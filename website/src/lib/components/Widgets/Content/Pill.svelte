<script>
    import CoverPlaceholder from "#lib/assets/images/placeholder/cover.avif"
    import Badge from "../Badge.svelte";
    const { badge = {
      title: "Lord of Mysteries"
    }, showBadge = true } = $props()
</script>

<div class="relative">
    <main class=" cursor-pointer flex flex-row items-center bg-white/2 hover:bg-white/10 border border-white/10 rounded-md overflow-hidden">
        <img alt="cover-art" src={CoverPlaceholder} class=" m-1 rounded-md w-7 md:w-9 overflow-hidden">
        <h1 class="opacity-70 truncate px-2 md:text-sm text-[10px]">Lord of Mysteries</h1>
    </main>

    <div class="absolute -right-0.75 -bottom-0.75 text-[8px] md:text-[12px]">
        {#if showBadge}
            <Badge theme="badge-hot" text="3h ago" />
        {/if}
    </div>
</div>