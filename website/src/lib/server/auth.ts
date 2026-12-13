
import { sveltekitCookies } from "better-auth/svelte-kit";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db/index"; // your drizzle instance
import 'dotenv/config'
import { getRequestEvent } from "$app/server";
import { username } from "better-auth/plugins";

export const auth = betterAuth({
  plugins: [sveltekitCookies(getRequestEvent), username()],
    database: drizzleAdapter(db, {
        provider: "pg", // or "mysql", "sqlite"
    }),
  emailAndPassword: {
      enabled: true
  },
  socialProviders: {
    discord: {
      clientId: process.env.DISCORD_CLIENT_ID!,
      clientSecret: process.env.DISCORD_CLIENT_SECRET!,
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!
    }
  }
});