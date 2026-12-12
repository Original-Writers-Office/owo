import { authClient } from "#lib/server/auth-client.ts";

import type { Actions } from "./$types";
export const actions = {
  default: async ({request, cookies}) => {
    const data = await request.formData();
    const usernameOrEmail = data.get("usernameOrEmail")?.toString().trim();
    const password = data.get("password")?.toString().trim()

    handleLogin(usernameOrEmail as string, password as string)
  }
}

async function handleLogin(email: string, password: string) {
  const { data, error } = await authClient.signIn.email({
    email,
    password,
    callbackURL: "/"
  }, {
    onError: (ctx) => {
      alert(ctx.error.message);
    }
  })
}