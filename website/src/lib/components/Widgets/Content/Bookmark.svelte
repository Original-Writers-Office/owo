<script>
    import CoverPlaceholder from '#lib/assets/images/placeholder/cover.avif'

    let { selected = false } = $props()
    
    const field =
        'w-16 rounded-md bg-white/5 border border-white/15 px-2.5 py-1.5 text-sm text-text ' +
        'transition-colors hover:border-white/30 focus:outline-none focus:border-white/50 ' +
        '[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none ' +
        '[&::-webkit-outer-spin-button]:appearance-none';

    let isSelected = $derived(selected)
</script>

<div
    class="grid grid-cols-[auto_minmax(0,1fr)] {isSelected ? 'outline-1 outline-red-900/50' :'outline-none outline-red-900/50'} md:bookmark-cols items-center
           gap-x-3 md:gap-x-4 gap-y-3 min-w-0 px-3 py-3 md:py-2.5
           bg-black border border-white/10 rounded-xl
           transition-colors hover:border-white/25"
>
    <!-- CHECKBOX -->
    <div class="flex items-center justify-center">
        <input
            bind:checked={isSelected}
            type="checkbox"
            aria-label="Select bookmark"
            class="appearance-none size-5 rounded-full bg-black border border-white/20
                   cursor-pointer transition-colors
                   checked:bg-red-600 checked:border-red-600
                   checked:bg-[url('data:image/svg+xml;utf8,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2016%2016%22%20fill=%22none%22%20stroke=%22white%22%20stroke-width=%222.5%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22><path%20d=%22M3.5%208.5l3%203%206-7%22/></svg>')]
                   checked:bg-center checked:bg-no-repeat checked:bg-size-[70%]"
        >
    </div>

    <!-- TITLE -->
    <div class="flex items-center gap-3 min-w-0">
        <img
            class="w-9 aspect-2/3 object-cover rounded-md shrink-0"
            src={CoverPlaceholder}
            alt="Lord of Mysteries cover"
        >
        <div class="min-w-0">
            <h2 class="text-base md:text-lg font-semibold leading-snug text-text/90 line-clamp-2">
                Lord of Mysteries
            </h2>
            <p class="md:hidden mt-0.5 text-sm md:w-5 text-text/60 line-clamp-2">
                Cuttlefish that Loves Diving
            </p>
        </div>
    </div>

    <!-- AUTHOR (desktop column) -->
    <p class="hidden md:block text-sm text-text/70 line-clamp-2 min-w-0">
        Cuttlefish that Loves Diving
    </p>

    <!-- STATS -->
    <div class="col-start-2 flex flex-wrap items-center gap-x-4 gap-y-2.5 md:contents">

        <!-- CHAPTERS -->
        <div class="flex items-center gap-2 min-w-0">
            <span class="md:hidden text-[11px] uppercase tracking-wider text-text/40">Ch.</span>
            <input class={field} type="number" min="0" inputmode="numeric" aria-label="Current chapter">
            <span class="text-sm text-text/60 whitespace-nowrap">/ 1,104</span>
        </div>

        <!-- RATING -->
        <div class="flex items-center gap-2 min-w-0">
            <span class="md:hidden text-[11px] uppercase tracking-wider text-text/40">Rating</span>
            <input class={field} type="number" min="0" max="10" step="0.5" inputmode="decimal" aria-label="Rating">
            <span class="text-sm text-text/60 whitespace-nowrap">/ 10</span>
        </div>

        <!-- STATUS -->
        <div class="min-w-0 w-full sm:w-auto md:w-full">
            <select
                aria-label="Reading status"
                class="w-full rounded-md bg-white/5 border border-white/15 px-2.5 py-1.5
                       text-xs font-semibold tracking-wide text-text scheme-dark
                       transition-colors hover:border-white/30
                       focus:outline-none focus:border-white/50 cursor-pointer"
            >
                <option>READING</option>
                <option>COMPLETED</option>
                <option>RE-READING</option>
                <option>PLAN TO READ</option>
                <option>DROPPED</option>
            </select>
        </div>
    </div>
</div>