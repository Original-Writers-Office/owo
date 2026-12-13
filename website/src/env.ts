import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  DATABASE_URL: { description: 'The database connection string.' },
  RESEND_API_KEY: {},
	DISCORD_CLIENT_ID: {},
	DISCORD_CLIENT_SECRET: {},
	GOOGLE_CLIENT_ID: {},
	GOOGLE_CLIENT_SECRET: {}
});
