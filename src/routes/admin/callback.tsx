import { createFileRoute, redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { setCookie } from "@tanstack/react-start/server";
import { jwtVerify, createRemoteJWKSet } from "jose";
import { z } from "zod";
import { logSecurityEvent } from "@/lib/backend/security-log";
import { createSessionCookie } from "@/lib/backend/auth";

/**
 * Exchanges the Auth0 authorization code for tokens, verifies the ID token's
 * signature against Auth0's public JWKS, then mints our own short-lived
 * signed session cookie (see src/lib/server/auth.ts) rather than storing
 * Auth0's tokens client-side.
 *
 * Requires env vars (server-only, not VITE_-prefixed):
 *   AUTH0_DOMAIN, AUTH0_CLIENT_ID, AUTH0_CLIENT_SECRET, APP_URL, SESSION_SECRET
 */
const exchangeCodeSchema = z.object({ code: z.string() });

let jwks: ReturnType<typeof createRemoteJWKSet> | null = null;
function getJwks(domain: string) {
  if (!jwks) jwks = createRemoteJWKSet(new URL(`https://${domain}/.well-known/jwks.json`));
  return jwks;
}

const exchangeCode = createServerFn({ method: "POST" })
  .validator(exchangeCodeSchema)
  .handler(async ({ data }) => {
    const domain = process.env.AUTH0_DOMAIN;
    const clientId = process.env.AUTH0_CLIENT_ID;
    const clientSecret = process.env.AUTH0_CLIENT_SECRET;
    if (!domain || !clientId || !clientSecret) {
      throw new Error("Auth0 server env vars are not configured.");
    }

    const tokenRes = await fetch(`https://${domain}/oauth/token`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        grant_type: "authorization_code",
        client_id: clientId,
        client_secret: clientSecret,
        code: data.code,
        redirect_uri: `${process.env.APP_URL ?? ""}/admin/callback`,
      }),
    });

    if (!tokenRes.ok) {
      const errBody = await tokenRes.text();
      await logSecurityEvent({ eventType: "admin_login_failed", detail: { reason: "token_exchange", body: errBody } });
      throw new Error(`Login failed: token exchange - ${errBody}`);
    }

    const tokens = (await tokenRes.json()) as { id_token: string; access_token: string };

    // Verify the ID token's signature + claims against Auth0's own JWKS —
    // this is what actually proves the token wasn't forged.
    let email: string;
    try {
      const { payload } = await jwtVerify(tokens.id_token, getJwks(domain), {
        issuer: `https://${domain}/`,
        audience: clientId,
      });
      if (!payload.email || payload.email_verified !== true) {
        throw new Error("Email not present or not verified on Auth0 account.");
      }
      email = String(payload.email).toLowerCase();
    } catch (err) {
      await logSecurityEvent({ eventType: "admin_login_failed", detail: { reason: "token_verify_failed" } });
      throw new Error(`Login failed: token verify - ${err instanceof Error ? err.message : String(err)}`);
    }

    const sessionToken = await createSessionCookie(email);
    setCookie("luron_admin_session", sessionToken, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 12, // 12h, matches the JWT's own expiry
      path: "/",
    });

    await logSecurityEvent({ eventType: "admin_login_succeeded", actorEmail: email });

    return { ok: true };
  });

export const Route = createFileRoute("/admin/callback")({
  validateSearch: z.object({ code: z.string().optional(), error: z.string().optional() }),
  beforeLoad: async ({ search }) => {
    if (search.error || !search.code) {
      throw redirect({ to: "/admin/login" });
    }
    await exchangeCode({ data: { code: search.code } });
    throw redirect({ to: "/admin" });
  },
  component: () => null,
});