<script>
    import Search from "#lib/components/Widgets/Search.svelte";
    import Icon from "@iconify/svelte"
    import ProfileButton from "./NavProfile.svelte"

    // import knovel icon/logo
    import KnovelWordmark from "#lib/assets/images/knovel/logo.svg"
    import KnovelEye from "#lib/assets/images/knovel/eye.svg"
</script>

<main class="md:grid md:grid-cols-3 min-w-0 max-w-full flex py-2 items-center justify-items-center">
    <div class="hidden md:flex w-full text-center text-xl">
        <a href="/" class="hover:opacity-100 mx-auto opacity-70"><img alt="Knovel" src={KnovelWordmark} class="w-30"></a>
    </div>

    <div class="ml-auto md:hidden flex items-center px-1 min-w-0">
        <a href="/" class="text-ui opacity-70 p-3 bg-black rounded-md min-w-0">
            <img class="aspect-square w-11" alt="Knovel" src={KnovelEye}>
        </a>
    </div>

    <div class="w-full">
        <Search />
    </div>
    <div class="hidden md:flex w-full md:items-center">
        <main class="text-ui mx-auto flex items-center gap-1">
            <!-- CREATE -->
            <button class="opacity-70 cursor-pointer hover:bg-white/7 rounded-full text-ui overflow-hidden p-2">
                <Icon icon="material-symbols:add-rounded"/>
            </button>

            <!-- FILTER -->
            <button class="opacity-70 cursor-pointer hover:bg-white/7 rounded-full text-ui overflow-hidden p-2">
                <Icon icon="material-symbols:filter-alt"/>
            </button>

            <!-- NOTIFICATION -->
            <button class="opacity-70 cursor-pointer hover:bg-white/7 rounded-full text-ui overflow-hidden p-2">
                <Icon icon="material-symbols:notifications-rounded"/>
            </button>

            <ProfileButton />
        </main>
    </div>

    <div class="ml-auto md:hidden flex items-center px-1">
        <ProfileButton />
    </div>
</main>
