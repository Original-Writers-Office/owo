import { defineEnvVars } from '@sveltejs/kit/env';
import { building } from '$app/env';

const requiredAtRuntime = (val: string | undefined) => {
	if (!building && !val) throw new Error('Value is missing');
	return val ?? '';
};

export const variables = defineEnvVars({
  DATABASE_URL: { description: 'The database connection string.', schema: requiredAtRuntime },
  RESEND_API_KEY: { schema: requiredAtRuntime },
	DISCORD_CLIENT_ID: { schema: requiredAtRuntime },
	DISCORD_CLIENT_SECRET: { schema: requiredAtRuntime },
	GOOGLE_CLIENT_ID: { schema: requiredAtRuntime },
	GOOGLE_CLIENT_SECRET: { schema: requiredAtRuntime }
});
