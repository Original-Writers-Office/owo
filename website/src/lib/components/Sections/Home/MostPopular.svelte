<script>
    import ContentCardWidget from "#lib/components/Widgets/Content/Card.svelte";
    import Icon from "@iconify/svelte"
</script>

<main class="p-2 min-w-0 max-w-full overflow-hidden contain-inline-size">
    <h1 class="opacity-70 pb-2 flex items-center gap-1"><span class="text-ui"><Icon icon="material-symbols:whatshot-rounded"/></span>Most Popular</h1>
    <div class="flex flex-row scroll-smooth overflow-x-auto snap-x snap-mandatory scrollbar gap-1">
        <ContentCardWidget />
        <ContentCardWidget />
        <ContentCardWidget />
        <ContentCardWidget />
        <ContentCardWidget />
        <ContentCardWidget />
    </div>
</main>
