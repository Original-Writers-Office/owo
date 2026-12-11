<script>
    import CoverPlaceholder from "#lib/assets/images/placeholder/cover.avif"

    // widget data
    let { data, type = "NOVEL" } = $props();

</script>

{#if type === 'NOVEL'}
    <!-- NOVEL WIDGET -->
    <main class="cursor-pointer w-full flex items-center gap-1 hover:bg-white/15 rounded-md overflow-hidden">
        <img alt="cover-art" src={CoverPlaceholder} class="m-1 rounded-md aspect-3/4 h-20 object-fill overflow-hidden">
        <h1>Lord of the Mysteries</h1>
    </main>

{:else if type === 'USER'}
    <!-- USER WIDGET -->
    <main class="rounded-full text-[12px] w-fit py-1.5 px-1.5 cursor-pointer gap-1.5 flex items-center hover:bg-white/15 overflow-hidden">
        <div class="aspect-square bg-white rounded-full w-5"></div>
        <h1 class="truncate">barden</h1>
    </main>

{:else if type === 'TAG'}
    <!-- TAG WIDGET -->
    <main class="rounded-md text-[12px] w-fit p-1.5 cursor-pointer bg-white/5 hover:bg-white/15 border border-white/2 overflow-hidden">
        <h1 class="truncate">Female Lead Falls in Love First</h1>
    </main>

{/if}
