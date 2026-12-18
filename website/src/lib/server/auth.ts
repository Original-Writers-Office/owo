import { sveltekitCookies } from "better-auth/svelte-kit";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db/index";
import { getRequestEvent } from "$app/server";
import { username } from "better-auth/plugins";
import { generateUsername, generateFromEmail } from "unique-username-generator"
import { Resend } from "resend";
import {
	RESEND_API_KEY,
	DISCORD_CLIENT_ID,
	DISCORD_CLIENT_SECRET,
	GOOGLE_CLIENT_ID,
	GOOGLE_CLIENT_SECRET
} from "$app/env/private";

const resend = new Resend(RESEND_API_KEY);

function usernameFrom(email?: string | null): string {
  return email
    ? generateFromEmail(email, 4)   // "john.smith@gmail.com" -> "johnsmith4821"
    : generateUsername("", 4)       // fallback
}

export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: "pg",
	}),
	emailAndPassword: {
		enabled: true,
		requireEmailVerification: true,
	},
	emailVerification: {
		sendOnSignUp: true,
		sendOnSignIn: true,
		autoSignInAfterVerification: true,
		sendVerificationEmail: async ({ user, url }) => {
			void resend.emails.send({
				from: "onboarding@resend.dev",
				to: user.email,
				subject: "Verify your email",
				html: `<p>Hi ${user.name}, <a href="${url}">click here to verify your email</a>.</p>`,
			});
		},
	},
	socialProviders: {
		discord: {
			clientId: DISCORD_CLIENT_ID,
      clientSecret: DISCORD_CLIENT_SECRET,
      mapProfileToUser: (profile) => {
        const name = usernameFrom(profile.email)
        return { username: name, displayUsername: name }
      }
		},
		google: {
			clientId: GOOGLE_CLIENT_ID,
			clientSecret: GOOGLE_CLIENT_SECRET,
      mapProfileToUser: (profile) => {
        const name = usernameFrom(profile.email)
        return { username: name, displayUsername: name }
      }
		},
	},
	plugins: [username(), sveltekitCookies(getRequestEvent)],
});
