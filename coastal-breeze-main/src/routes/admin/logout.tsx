import { createFileRoute, redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { setCookie } from "@tanstack/react-start/server";

const clearSession = createServerFn({ method: "POST" }).handler(async () => {
  setCookie("luron_admin_session", "", { maxAge: 0, path: "/" });
  return { ok: true };
});

export const Route = createFileRoute("/admin/logout")({
  beforeLoad: async () => {
    await clearSession();
    throw redirect({ to: "/admin/login" });
  },
  component: () => null,
});
