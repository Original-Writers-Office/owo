<script>
    import Icon from "@iconify/svelte"
    import { GlobalIconography } from "#lib/modules/app.svelte.ts";
    const links = {
      'Discord': "https://discord.gg/X2DrBYPzwh",
      'Github': "https://github.com/Original-Writers-Office/owo"
    }
    import KnovelWordmark from '#lib/assets/images/knovel/logo.svg'
</script>

<main class="p-2 min-w-0 contain-inline-size rounded-md border border-white/4 flex flex-col">
    <h1 class="text-2xl px-2 opacity-70"><img alt="Knovel" src={KnovelWordmark} class="w-30"></h1>
    <div class="md:grid md:grid-cols-4 md:grid-rows-1 flex flex-col my-5 gap-5">
        <div class="md:text-[16px] px-2 flex flex-col ">
            <h1 class="font-bold mb-1.75 opacity-70">Navigate</h1>
            <a href="/" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Community Guidelines']} />Home</a>
            <a href="/profile" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Profile']} />Profile</a>
            <a href="/dashboard" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Dashboard']} />Dashboard</a>
            <a href="/analytics" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Analytics']} />Analytics</a>
            <a href="/settings" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:settings-rounded" />Settings</a>
        </div>
        <div class="md:text-[16px] px-2 flex flex-col ">
            <h1 class="font-bold mb-1.75 opacity-70">Terms of Use</h1>
            <a href="/terms-of-use/community-guidelines" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Community Guidelines']} />Community Guidelines</a>
            <a href="/terms-of-use/content-rules" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Content Rules']} />Content Rules</a>
            <a href="#" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Publishing Guidelines']} />Publishing Guidelines</a>
            <a href="/terms-of-use/privacy-policy" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Privacy Policy']} />Privacy Policy</a>
        </div>
        <div class="md:text-[16px] px-2 flex flex-col">
            <h1 class="font-bold mb-1.75 opacity-70">Features</h1>
            <a href="#" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:book-6-rounded" />Write Novels</a>
            <a href="#" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:tools-pliers-wire-stripper" />Preferences</a>
        </div>
        <div class="px-2 flex flex-col">
            <h1 class="font-bold mb-1.75 opacity-70">Contact Us</h1>
            <a href={links['Discord']} class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="akar-icons:discord-fill" />Discord</a>
        </div>
        
    </div>

    <p class="px-2 opacity-50">Copyright KNOVEL 2027. All Rights Reserved.</p>
</main>
