import {auth} from '#lib/server/auth.ts'
import { error, redirect } from '@sveltejs/kit';

export const actions = {
  default: async ({request, url}) => {
    const data = await request.formData();
    const usernameOrEmail = data.get("usernameOrEmail")?.toString().trim();
    const password = data.get("password")?.toString().trim()
    
    const headers = new Headers(request.headers);
    if (!headers.get('origin') || headers.get('origin') === 'null') {
      headers.set('origin', url.origin);
    }
    
    await handleLogin(usernameOrEmail as string, password as string, request.headers);
  }
}

async function handleLogin(email: string, password: string, headers: Headers) {
  try {
    await auth.api.signInEmail({
      body: {
        email,
        password,
      }, headers: headers
    })
    redirect(303, "/")
  } catch (err) {
    error(404, "An error occured.")
  }
}