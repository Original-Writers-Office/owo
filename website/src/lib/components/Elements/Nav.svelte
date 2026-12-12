<script>
    import Search from "#lib/components/Widgets/Search.svelte";
    import Icon from "@iconify/svelte"

    import ProfilePicPlaceholder from "#lib/assets/images/placeholder/profile.webp"
</script>

<main class="md:grid md:grid-cols-3 flex py-2 items-center justify-items-center">
    <div class="hidden md:flex w-full text-center text-xl">
        <a href="/" class="hover:opacity-100 mx-auto opacity-70">Original Writers Office</a>
    </div>

    <div class="ml-auto md:hidden flex items-center px-1">
        <button class="text-ui opacity-70 p-3 bg-black rounded-md">
            <Icon icon="material-symbols:house-rounded" />
        </button>
    </div>

    <div class="w-full">
        <Search />
    </div>
    <div class="hidden md:flex w-full md:items-center opacity-70">
        <main class="text-ui mx-auto flex items-center gap-1">
            <!-- CREATE -->
            <button class="cursor-pointer hover:bg-white/7 rounded-full text-ui overflow-hidden p-2">
                <Icon icon="material-symbols:add-rounded"/>
            </button>
            
            <!-- FILTER -->
            <button class="cursor-pointer hover:bg-white/7 rounded-full text-ui overflow-hidden p-2">
                <Icon icon="material-symbols:filter-alt"/>
            </button>

            <!-- NOTIFICATION -->
            <button class="cursor-pointer hover:bg-white/7 rounded-full text-ui overflow-hidden p-2">
                <Icon icon="material-symbols:notifications-rounded"/>
            </button>
            
            <button class="cursor-pointer hover:bg-white/7 rounded-full overflow-hidden w-12 flex items-center">
                <img alt="Your Profile-Pic" class="w-12" src={ProfilePicPlaceholder} />
            </button>
        </main>
    </div>

    <div class="ml-auto md:hidden flex items-center px-1">
        <button class="text-ui opacity-70 p-3 bg-black rounded-md">
            <Icon icon="material-symbols:menu-rounded" />
        </button>
    </div>
</main>
