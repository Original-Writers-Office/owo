import { fail, redirect } from "@sveltejs/kit";
import { APIError } from "better-auth/api";
import { auth } from "#lib/server/auth.ts";
import type { Actions } from "./$types";

export const actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const username = data.get("username")?.toString().trim();
    const email = data.get("email")?.toString().trim();
    const password = data.get("password")?.toString(); // don't trim passwords

    if (!username || !email || !password) {
      return fail(400, { username, email, error: "All fields are required" });
    }

    try {
      await auth.api.signUpEmail({
        body: { name: username, email, password }
      });
    } catch (error) {
      if (error instanceof APIError) {
        return fail(400, { username, email, error: error.message });
      }
      console.log(error)
      throw error; // unexpected, let SvelteKit log it
    }

    redirect(303, "/"); // keep outside try/catch
  }
} satisfies Actions;