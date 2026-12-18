import { error } from "@sveltejs/kit"
import type { PageServerLoad, RouteParams } from './$types'
import { auth } from '#lib/server/auth.ts';
import { db } from '#lib/server/db/index.ts';
import { user, type User } from '#lib/server/db/schema.ts';
import { eq } from 'drizzle-orm';


export const load: PageServerLoad = async ({ request, locals, params }) => {
  const queryUserData = await getUserData(params?.username);
  return {
    queryUserData,
    user: locals.user,
    isAccountOwner: await isAccountOwner(request, locals, params)
  };
}

async function isAccountOwner(request: Request, locals: App.Locals, params: RouteParams): Promise<boolean> {
  const headers = request.headers
  const sessionData = await auth.api.getSession({ headers });
  if (!sessionData) return false;
  return sessionData.user.id === locals.user.id && params?.username === locals.user.username;
}

async function getUserData(username: string) {

  try {
    // only get some data and not all.
    const [userData] = await db.select({
      id: user.id,
      username: user.displayUsername,
      image: user.image,
      createdAt: user.createdAt,
      karma: user.karma
    }).from(user).where(eq(user.username, username)).limit(1);
    return userData
  } catch (err) {
    console.log(err);
    error(404, "User not found.");
  }
}