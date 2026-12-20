<script>
    import Icon from "@iconify/svelte"
    import { GlobalIconography } from "#lib/modules/app.svelte.ts";
    const links = {
      'Discord': "https://discord.gg/X2DrBYPzwh",
      'Github': "https://github.com/Original-Writers-Office/owo"
    }

    const socials = [
      {href: "https://x.com", icon: "akar-icons:x-fill"},
      {href: "https://github.com", icon: "akar-icons:github-fill"},
      {href: "https://instagram.com", icon: "akar-icons:instagram-fill"},
      {href: "https://bluesky.com", icon: "bxl:bluesky"},
    ]
    import KnovelWordmark from '#lib/assets/images/knovel/logo.svg'
</script>

<main class="p-2 py-5 min-w-0 contain-inline-size border-t border-white/4 flex flex-col md:flex-row gap-3.5 justify-center">
    <div class="flex flex-col md:items-end px-2 md:px-3.5 md:border-r border-white/20">
        <h1 class="text-2xl opacity-normal"><img alt="Knovel" src={KnovelWordmark} class="w-30"></h1>
        <p class="hidden md:flex text-[12px] opacity-normal">Read & write Webnovels for free!</p>
        <div class="flex my-2 flex-wrap items-end gap-2 md:gap-1.25">
            {#each socials as socialLink}
                <a href={socialLink.href} rel="noopener noreferrer" target="_blank" class="opacity-normal text-ui md:text-[18px] hover:opacity-100"><Icon icon={socialLink.icon}/></a>
            {/each}
        </div>
    </div>
    <div class="flex flex-row flex-wrap md:flex-row gap-5 md:gap-2">
        <div class="md:text-[16px] px-2 w-fit flex flex-col ">
            <h1 class="font-bold mb-1.75 text-[13px] opacity-redundant uppercase">Navigate</h1>
            <a href="/" class="flex items-center gap-1 hover:opacity-100 opacity-mild w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Community Guidelines']} />Home</a>
            <a href="/profile" class="flex items-center gap-1 hover:opacity-100 opacity-mild w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Profile']} />Profile</a>
            <a href="/dashboard" class="flex items-center gap-1 hover:opacity-100 opacity-mild w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Dashboard']} />Dashboard</a>
            <a href="/analytics" class="flex items-center gap-1 hover:opacity-100 opacity-mild w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Analytics']} />Analytics</a>
            <a href="/settings" class="flex items-center gap-1 hover:opacity-100 opacity-mild w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:settings-rounded" />Settings</a>
        </div>
        <div class="md:text-[16px] px-2 flex flex-col ">
            <h1 class="font-bold mb-1.75 text-[13px] opacity-redundant uppercase">Terms of Use</h1>
            <a href="/terms-of-use/community-guidelines" class="flex items-center gap-1 hover:opacity-100 opacity-mild w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Community Guidelines']} />Community Guidelines</a>
            <a href="#" class="flex items-center gap-1 hover:opacity-100 opacity-mild w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Publishing Guidelines']} />Publishing Guidelines</a>
            <a href="/terms-of-use/content-rules" class="flex items-center gap-1 hover:opacity-100 opacity-mild w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Content Rules']} />Content Rules</a>
            <a href="/terms-of-use/privacy-policy" class="flex items-center gap-1 hover:opacity-100 opacity-mild w-fit" target="_blank" rel="noopener noreferrer"><Icon icon={GlobalIconography['Privacy Policy']} />Privacy Policy</a>
        </div>
        <div class="md:text-[16px] px-2 flex flex-col">
            <h1 class="font-bold mb-1.75 text-[13px] opacity-redundant uppercase">Features</h1>
            <a href="#" class="flex items-center gap-1 hover:opacity-100 opacity-mild w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:book-6-rounded" />Write Novels</a>
            <a href="#" class="flex items-center gap-1 hover:opacity-100 opacity-mild w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:tools-pliers-wire-stripper" />Preferences</a>
        </div>
        <div class="px-2 flex flex-col">
            <h1 class="font-bold mb-1.75 text-[13px] opacity-redundant uppercase">Contact Us</h1>
            <a href={links['Discord']} class="flex items-center gap-1 hover:opacity-100 opacity-mild w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="akar-icons:discord-fill" />Discord</a>
        </div>
    </div>

</main>
<p class="p-2 opacity-50 text-center">Copyright © Knovel 2027. All Rights Reserved.</p>
