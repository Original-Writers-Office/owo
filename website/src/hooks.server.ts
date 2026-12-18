import { auth } from "#lib/server/auth.ts";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env";
import { redirect } from "@sveltejs/kit";

const STATUS: number = 0;

export async function handle({ event, resolve }) {
  
  if (STATUS > 0) {
    switch (STATUS) {
      case 1:
        if (!event.url.pathname.startsWith('/status/maintenance')) {
          redirect(307, "/status/maintenance");
        }
    }
  }
  
  const session = await auth.api.getSession({ headers: event.request.headers });
  event.locals.user = session?.user
  event.locals.session = session?.session
  return svelteKitHandler({ event, resolve, auth, building });
}
