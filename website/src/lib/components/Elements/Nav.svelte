<script>
    import Search from "#lib/components/Widgets/Search.svelte";
    import Icon from "@iconify/svelte"
    import ProfileButton from "./NavProfile.svelte"

    // import knovel icon/logo
    import KnovelWordmark from "#lib/assets/images/knovel/logo.svg"
    import KnovelEye from "#lib/assets/images/knovel/eye.svg"
</script>

<main class="gap-5 px-3 pt-5 min-w-0 max-w-full md:max-w-150 flex md:pt-0 md:py-2 items-stretch md:items-center mx-auto">
    
    <div class="hidden md:flex w-full text-center text-xl">
        <a href="/" class="hover:opacity-100 mx-auto opacity-70"><img alt="Knovel" src={KnovelWordmark} class="w-30"></a>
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