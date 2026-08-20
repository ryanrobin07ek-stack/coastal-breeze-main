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
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="max-w-sm text-center">
        <p className="eyebrow">Admin</p>
        <h1 className="mt-4 font-display text-3xl text-foreground">Sign in</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Manage rooms and bookings for Don Lonur.
        </p>
        <button
          onClick={() => {
            window.location.href = buildAuthorizeUrl();
          }}
          className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 text-[0.72rem] tracking-[0.2em] text-accent-foreground"
        >
          CONTINUE WITH AUTH0
        </button>
      </div>
    </div>
  );
}
