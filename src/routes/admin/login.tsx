import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/login")({
  component: AdminLogin,
});

/**
 * Kicks off Auth0's Universal Login (hosted, redirect-based — Auth0 handles
 * the actual password form, so no credentials ever touch this app directly).
 *
 * Requires env vars (public, safe to expose to the browser):
 *   VITE_AUTH0_DOMAIN
 *   VITE_AUTH0_CLIENT_ID
 * and in your Auth0 Application settings, add this as an Allowed Callback URL:
 *   https://luron.rrobin.co.ke/admin/callback  (and the localhost equivalent for dev)
 */
function buildAuthorizeUrl() {
  const domain = import.meta.env.VITE_AUTH0_DOMAIN as string;
  const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID as string;
  const redirectUri = `${window.location.origin}/admin/callback`;

  const params = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: "openid profile email",
  });

  return `https://${domain}/authorize?${params.toString()}`;
}

function AdminLogin() {
  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-deep px-4">
      <div className="relative w-full max-w-sm text-center">
        <p className="eyebrow text-[oklch(0.93_0.035_80_/_0.65)]">Don Lonur</p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-[oklch(0.97_0.012_88)]">
          Admin sign in
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[oklch(0.97_0.012_88_/_0.65)]">
          Manage rooms and bookings for the property.
        </p>
        <button
          onClick={() => {
            window.location.href = buildAuthorizeUrl();
          }}
          className="mt-10 inline-flex w-full items-center justify-center rounded-full bg-[var(--coral)] px-6 py-3.5 text-[0.72rem] font-medium tracking-[0.2em] text-[oklch(0.99_0.01_88)] transition-opacity hover:opacity-90"
        >
          CONTINUE WITH AUTH0
        </button>
        <a
          href="/"
          className="mt-8 inline-block text-xs tracking-[0.15em] text-[oklch(0.97_0.012_88_/_0.4)] transition-colors hover:text-[oklch(0.97_0.012_88_/_0.8)]"
        >
          ← BACK TO SITE
        </a>
      </div>
    </div>
  );
}