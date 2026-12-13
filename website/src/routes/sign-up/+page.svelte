<script lang="ts">
    import Icon from "@iconify/svelte"
    import { authClient } from "#lib/modules/auth-client.ts";

      async function providerAuth(provider: "google" | "discord") {
      await authClient.signIn.social({
        provider, 
        callbackURL: "/"
      })
    }
    
</script>

<div class="flex flex-col mx-auto">
    <div class="flex flex-col my-15">
        <h1 class="text-[12px]">Original Writers' Office</h1>
        <h1 class="font-title text-5xl">Create Account</h1>
    </div>
    <main class="">
        <form method="POST" action="?/default" class="flex flex-col gap-2">
            <label class="flex flex-col gap-1 opacity-70">
                Enter Username
                <input name="username" class="px-3 py-1.5 text-white bg-white/5 outline-0" type="text">
            </label>
            <label class="flex flex-col gap-1 opacity-70">
                Enter Email
                <input name="email" class="px-3 py-1.5 text-white bg-white/5 outline-0" type="text">
            </label>
            <label class="flex flex-col gap-1 opacity-70">
                Enter Password
                <input name="password" class="px-3 py-1.5 text-white bg-white/5 outline-0" type="password">
            </label>
            <button class="cursor-pointer px-3 py-1.5 text-center bg-white/5 hover:bg-white/30 rounded-md w-full opacity-70">Sign Up</button>
        </form>

        <h1 class="text-center text-[12px] opacity-70 my-2">Or Sign Up by Other Methods</h1>
        <div class="flex flex-col gap-1">
            <button onclick={() => providerAuth("discord")} class="cursor-pointer flex items-center gap-2 justify-center px-3 py-1.5 text-center bg-white/5 hover:bg-white/30 rounded-md w-full opacity-70">
                <Icon icon="akar-icons:discord-fill" />
                Discord
            </button>
            <button onclick={() => providerAuth("google")} class="cursor-pointer flex items-center gap-2 justify-center px-3 py-1.5 text-center bg-white/5 hover:bg-white/30 rounded-md w-full opacity-70">
                <Icon icon="akar-icons:google-fill" />
                Google
            </button>
        </div>
    </main>
</div>
