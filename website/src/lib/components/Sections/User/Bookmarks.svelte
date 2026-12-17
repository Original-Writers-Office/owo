<script>
    import Bookmark from '#lib/components/Widgets/Content/Bookmark.svelte';
    let { isViewingSelf = false } = $props();

    let selectAll = $state(false)
</script>

<main class="flex flex-col mx-auto w-full md:max-w-200 min-w-0">
    <div class="flex flex-col gap-1 min-w-0">

        <!-- HEADER (desktop only) -->
        <div class="hidden md:grid bookmark-cols items-center gap-x-4 px-3 py-2
                    border border-transparent
                    text-xs font-semibold uppercase tracking-wider text-text/50">
            <div class="flex justify-center">
                <input
                    bind:checked={selectAll}
                    type="checkbox"
                    aria-label="Select all"
                    class="appearance-none size-5 rounded-full bg-black border border-white/20
                           cursor-pointer transition-colors
                           checked:bg-red-600 checked:border-red-600
                           checked:bg-[url('data:image/svg+xml;utf8,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2016%2016%22%20fill=%22none%22%20stroke=%22white%22%20stroke-width=%222.5%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22><path%20d=%22M3.5%208.5l3%203%206-7%22/></svg>')]
                           checked:bg-center checked:bg-no-repeat checked:bg-size-[70%]"
                >
            </div>
            <span>Title</span>
            <span>Author</span>
            <span>Chapters</span>
            <span>Rating</span>
            <span>Status</span>
        </div>

        <Bookmark selected={selectAll} />
        <Bookmark selected={selectAll} />
    </div>
</main>