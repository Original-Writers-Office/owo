<script>
    import Icon from "@iconify/svelte"

    const links = {
      'Discord': "https://discord.gg/X2DrBYPzwh",
      'Github': "https://github.com/Original-Writers-Office/owo"
    }
</script>

<main class="p-2 bg-white/3 mb-5 min-w-0 contain-inline-size rounded-md border border-white/4 flex flex-col">
    <h1 class="text-2xl px-2 opacity-70">Original Writers' Office</h1>
    <div class="md:grid md:grid-cols-4 md:grid-rows-1 flex flex-col my-5 gap-5">
        <div class="md:text-[16px] px-2 flex flex-col ">
            <h1 class="font-bold mb-1.75 opacity-70">Terms of Use</h1>
            <a href="/terms-of-use/community-guidelines" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:nature-people-rounded" />Community Guidelines</a>
            <a href="/terms-of-use/content-rules" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:rule" />Content Rules</a>
            <a href="#" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:publish-sharp" />Publishing Guidelines</a>
            <a href="/terms-of-use/privacy-policy" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:shield" />Privacy Policy</a>
        </div>
        <div class="md:text-[16px] px-2 flex flex-col">
            <h1 class="font-bold mb-1.75 opacity-70">Features</h1>
            <a href="#" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:book-6-rounded" />Write Novels</a>
            <a href="#" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:dashboard" />Dashboard</a>
            <a href="#" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:bar-chart" />Analytics</a>
            <a href="#" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:tools-pliers-wire-stripper" />Preferences</a>
            <a href="#" class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="material-symbols:settings-rounded" />Settings</a>
        </div>
        <div class="px-2 flex flex-col">
            <h1 class="font-bold mb-1.75 opacity-70">Contact Us</h1>
            <a href={links['Discord']} class="flex items-center gap-1 hover:opacity-100 opacity-70 w-fit" target="_blank" rel="noopener noreferrer"><Icon icon="akar-icons:discord-fill" />Discord</a>
        </div>
        <div class="px-2">
            <h1 class="md:w-50 w-full opacity-70"><b>Original Writers' Office</b> is <u class="underline-offset-2">Open-Source</u>!</h1>
            <div class="flex items-center my-2 opacity-70">
                <a href={links['Github']} target="_blank" rel="noopener noreferrer" class="text-ui"><Icon icon="akar-icons:github-fill"/></a>
            </div>
        </div>
    </div>

    <p class="px-2 opacity-50">Original Writers' Office 2027. All Rights Reserved.</p>
</main>
