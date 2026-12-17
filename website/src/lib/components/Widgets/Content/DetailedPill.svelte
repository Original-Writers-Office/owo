<script>
    import Icon from '@iconify/svelte'
    import CoverPlaceholder from "#lib/assets/images/placeholder/cover.avif"
    const { badge = {}, showBadge = true, selected = false } = $props()

    let isSelected = $state(selected)
    $effect(() => { isSelected = selected })
</script>

<div class="relative w-full min-w-0">
    <div
        class="group flex flex-row items-center w-full min-w-0 overflow-hidden cursor-pointer
               rounded-md border border-white/10 bg-white/2 hover:bg-white/5 transition-colors
               {isSelected ? 'outline-1 outline-red-600/30' : 'outline-1 outline-transparent'}"
    >
        <div class="flex items-center justify-center px-3 shrink-0">
            <input
                bind:checked={isSelected}
                type="checkbox"
                aria-label="Select"
                class="appearance-none size-5 rounded-full bg-black border border-white/20
                       cursor-pointer transition-colors
                       checked:bg-red-600 checked:border-red-600
                       checked:bg-[url('data:image/svg+xml;utf8,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2016%2016%22%20fill=%22none%22%20stroke=%22white%22%20stroke-width=%222.5%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22><path%20d=%22M3.5%208.5l3%203%206-7%22/></svg>')]
                       checked:bg-center checked:bg-no-repeat checked:bg-size-[70%]"
            >
        </div>

        <img
            alt="cover-art"
            src={CoverPlaceholder}
            class="m-1 w-8 md:w-9 aspect-2/3 object-cover rounded-md shrink-0"
        >

        <!-- min-w-0 lets this shrink; the span is what actually truncates -->
        <div class="flex items-center gap-1 flex-1 min-w-0 px-2 opacity-70 text-xs md:text-sm">
            <span class="truncate">Lord of the Mysteries</span>
            <Icon icon="material-symbols:arrow-outward-rounded" class="shrink-0" />
        </div>

        <div class="flex items-center shrink-0 px-1.5 md:px-3.5 gap-0.5">
            <button aria-label="Add" class="text-[20px] p-1.5 md:p-2 rounded-full hover:bg-white/5">
                <Icon icon="material-symbols:add"/>
            </button>
            <button aria-label="Layout" class="text-[20px] p-1.5 md:p-2 rounded-full hover:bg-white/5">
                <Icon icon="material-symbols:dashboard"/>
            </button>
            <button aria-label="More" class="text-[20px] p-1.5 md:p-2 rounded-full hover:bg-white/5">
                <Icon icon="material-symbols:more-vert"/>
            </button>
        </div>
    </div>
</div>