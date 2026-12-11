<script>
    import CoverPlaceholder from "#lib/assets/images/placeholder/cover.avif"
    import Badge from "../Badge.svelte";
    const { badge = {} } = $props()
    const badgeColors = {
      'HOT': "bg-pink-700",
      'WARM': "bg-yellow-800",
      'COLD': "bg-indigo-950"
    }
    const badgeColor = badgeColors['HOT']
</script>

<div class="relative">
    <main class="group cursor-pointer flex flex-row items-center bg-white/2 border border-white/10 rounded-md overflow-hidden">
        <img alt="cover-art" src={CoverPlaceholder} class=" m-1 rounded-md aspect-3/4 w-9 overflow-hidden">
        <h1 class="opacity-70 truncate px-2">Lord of the Mysteries</h1>
    </main>

    <div class="absolute -right-0.75 -bottom-0.75 text-[12px]">
        <Badge theme="badge-hot" text="3h ago" />
    </div>
</div>