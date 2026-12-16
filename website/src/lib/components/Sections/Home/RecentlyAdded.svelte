<script>
    import Icon from "@iconify/svelte"
    import ContentCardWidget from "#lib/components/Widgets/Content/Card.svelte"
    
</script>

<main class="p-2 relative min-w-0 max-w-full overflow-hidden contain-inline-size">
    <h1 class="opacity-70 pb-2 flex items-center gap-1"><span class="text-ui"><Icon icon="material-symbols:delivery-truck-speed"/></span>New Arrivals</h1>
    <!-- <button class="text-[48px] text-red-500 opacity-40 hover:opacity-80 absolute left-0 top-1/3 hidden md:flex m-4"><Icon icon="material-symbols:arrow-circle-left" /></button> -->
    <!-- <button class="text-[48px] text-red-500 opacity-40 hover:opacity-80 absolute right-0 top-1/3 hidden md:flex m-4"><Icon icon="material-symbols:arrow-circle-right" /></button> -->

    <div class="flex flex-row scroll-smooth overflow-x-auto snap-x snap-mandatory scrollbar gap-1">
        <ContentCardWidget />
        <ContentCardWidget />
        <ContentCardWidget />
        <ContentCardWidget />
        <ContentCardWidget />
        <ContentCardWidget />
        <ContentCardWidget />
    </div>
</main>
