import type { PageServerLoad, RouteParams } from './$types'
import { auth } from '#lib/server/auth.ts';
export const load: PageServerLoad = async ({ request, locals, params }) => {
  const data = { user: locals.user, session: locals.session, params, isAccountOwner: await isAccountOwner(request, locals, params) }
  return data;
}

async function isAccountOwner(request: Request, locals: App.Locals, params: RouteParams): Promise<boolean> {
  const headers = request.headers
  const sessionData = await auth.api.getSession({ headers });
  if (!sessionData) return false;
  return sessionData.user.id === locals.user.id && params?.username === locals.user.username;
}