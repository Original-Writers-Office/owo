import { auth } from "#lib/server/auth.ts";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env";
import { redirect, type RequestEvent } from "@sveltejs/kit";

enum STATUS_CODE {
  HEALTHY = 0,
  MAINTENANCE,
  SERVERS_DOWN,
  WORK_IN_PROGRESS
}
const STATUS: number = STATUS_CODE.HEALTHY;

function redirectForce(event: RequestEvent, path: string) {
  if (!event.url.pathname.startsWith(`/status${path}`)) {
    redirect(307, `/status${path}`);
  }
}

export async function handle({ event, resolve }) {

  // if unhealthy
  if (STATUS > 0) {
    switch (STATUS) {
      case 1:
        redirectForce(event, "/maintenance")
        break
      case 2:
        redirectForce(event, "/servers-down")
        break
      case 3:
        redirectForce(event, "/work-in-progress")
        break
    }
  }

  const session = await auth.api.getSession({ headers: event.request.headers });
  event.locals.user = session?.user
  event.locals.session = session?.session
  return svelteKitHandler({ event, resolve, auth, building });
}
