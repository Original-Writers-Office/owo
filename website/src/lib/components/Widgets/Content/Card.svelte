<script>
    import CoverPlaceholder from "#lib/assets/images/placeholder/cover.avif"
    const { hideTitle = false } = $props()
</script>

<div class="group cursor-pointer flex flex-col w-1/3 md:w-1/6 p-1 shrink-0 snap-start rounded-md">
    <img alt="cover-art" src={CoverPlaceholder} class="w-full rounded-md aspect-3/4 shrink-0 snap-start overflow-hidden">
    {#if !hideTitle}
        <div class="w-full overflow-hidden line-clamp-2">
            <h1 class="opacity-70 group-hover:opacity-100">Lord of the Mysteries</h1>
        </div>
    {/if}
</div>
