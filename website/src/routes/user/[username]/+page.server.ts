import type { PageServerLoad, RouteParams } from './$types'
import { auth } from '#lib/server/auth.ts';
import { db } from '#lib/server/db/index.ts';
import { user } from '#lib/server/db/schema.ts';
import { eq } from 'drizzle-orm';

export const load: PageServerLoad = async ({ request, locals, params }) => {
  const queryUserData = await getUserData(params?.username);
  return { queryUserData, user: locals.user, session: locals.session, params, isAccountOwner: await isAccountOwner(request, locals, params)};
}

async function isAccountOwner(request: Request, locals: App.Locals, params: RouteParams): Promise<boolean> {
  const headers = request.headers
  const sessionData = await auth.api.getSession({ headers });
  if (!sessionData) return false;
  return sessionData.user.id === locals.user.id && params?.username === locals.user.username;
}

async function getUserData(username: string) {
  let userData;
  try {
    userData = await db.select().from(user).where(eq(user.username, username));
  } catch (err) {
    console.log(err);
    return null;
  }
  return userData
}