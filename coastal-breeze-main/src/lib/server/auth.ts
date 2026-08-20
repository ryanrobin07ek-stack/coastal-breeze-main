import { getCookie } from "@tanstack/react-start/server";
import { jwtVerify, SignJWT } from "jose";
import { getSupabaseAdmin } from "./supabase";
import { logSecurityEvent } from "./security-log";

/**
 * Admin auth gate.
 *
 * Flow: src/routes/admin/login.tsx sends the browser to Auth0's Universal
 * Login. Auth0 redirects back to src/routes/admin/callback.tsx with a code.
 * The callback exchanges that code for Auth0 tokens, verifies the ID token,
 * then mints its OWN short-lived signed session cookie (via createSessionCookie
 * below) rather than storing Auth0's tokens directly in the browser. Every
 * admin server function calls requireAdmin(), which reads + verifies that
 * cookie and checks the email against the `admins` table.
 *
 * SESSION_SECRET must be set in .env — a long random string (32+ chars).
 * Generate one with: openssl rand -hex 32
 */

export class UnauthorizedError extends Error {
  constructor(message = "Not authorized") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

const SESSION_COOKIE_NAME = "luron_admin_session";

function getSessionSecretKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "SESSION_SECRET is missing or too short — set a 32+ char random value in .env (openssl rand -hex 32)",
    );
  }
  return new TextEncoder().encode(secret);
}

/** Called from the Auth0 callback route after verifying the Auth0 ID token. */
export async function createSessionCookie(email: string): Promise<string> {
  const token = await new SignJWT({ email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("12h")
    .sign(getSessionSecretKey());
  return token;
}

async function getSessionEmail(): Promise<string | null> {
  const cookie = getCookie(SESSION_COOKIE_NAME);
  if (!cookie) return null;

  try {
    const { payload } = await jwtVerify(cookie, getSessionSecretKey());
    return typeof payload.email === "string" ? payload.email : null;
  } catch {
    // Expired or tampered token — treat as logged out, never throw here.
    return null;
  }
}

export async function requireAdmin(): Promise<{ email: string }> {
  let email: string | null = null;
  try {
    email = await getSessionEmail();
  } catch {
    email = null;
  }

  if (!email) {
    throw new UnauthorizedError("You must be logged in as an admin.");
  }

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("admins")
    .select("email")
    .eq("email", email.toLowerCase())
    .maybeSingle();

  if (error || !data) {
    await logSecurityEvent({
      eventType: "admin_check_failed",
      actorEmail: email,
    });
    throw new UnauthorizedError("This account is not an admin.");
  }

  return { email };
}
