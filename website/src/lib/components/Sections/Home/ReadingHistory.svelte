<script>
    import Icon from "@iconify/svelte"
    import ContentPillWidget from "#lib/components/Widgets/Content/Pill.svelte"

    let badge = { text: "3h ago"}
</script>

<main class="p-2">
    <h1 class="opacity-70 pb-2 flex items-center gap-1 pb-2"><span class="text-ui"><Icon icon="material-symbols:book-2"/></span>Continue Reading</h1>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-1.5">
        <ContentPillWidget showBadge={false} badge={badge} />
        <ContentPillWidget showBadge={false} badge={badge} />
        <ContentPillWidget showBadge={false} badge={badge} />
        <ContentPillWidget showBadge={false} badge={badge} />
        <ContentPillWidget showBadge={false} badge={badge} />
        <ContentPillWidget showBadge={false} badge={badge} />

        <!-- TRUNCATE FOR SMALLER SCREENS -->
        <ContentPillWidget showBadge={false} badge={badge} />
        <ContentPillWidget showBadge={false} badge={badge} />
    </div>
</main>
