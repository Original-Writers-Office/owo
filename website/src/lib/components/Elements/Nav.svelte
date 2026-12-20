<script>
    import Search from "#lib/components/Widgets/Search.svelte";
    import Icon from "@iconify/svelte"
    import ProfileButton from "./NavProfile.svelte"

    // import knovel icon/logo
    import KnovelWordmark from "#lib/assets/images/knovel/logo.svg"
    import KnovelEye from "#lib/assets/images/knovel/eye.svg"
</script>

<main class="gap-5 px-2 min-w-0 max-w-full md:max-w-150 flex py-2 items-stretch md:items-center mx-auto">
    <div class="hidden md:flex w-full text-center text-xl">
        <a href="/" class="hover:opacity-100 mx-auto opacity-70"><img alt="Knovel" src={KnovelWordmark} class="w-30"></a>
    </div>

    <div class="md:hidden flex items-center px-1 min-w-0">
        <a href="/" class="text-ui opacity-70 p-3 rounded-md min-w-0">
            <img class="aspect-square scale-300 w-11" alt="Knovel" src={KnovelWordmark}>
        </a>
    </div>

    <div class="w-full">
        <Search />
    </div>
    <div class="hidden md:flex text-ui items-center gap-1">
        <ProfileButton />
    </div>

    <div class="md:hidden flex items-center px-1">
        <ProfileButton />
    </div>
</main>
