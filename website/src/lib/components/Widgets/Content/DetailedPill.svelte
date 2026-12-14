<script>
    import Icon from '@iconify/svelte'
    import CoverPlaceholder from "#lib/assets/images/placeholder/cover.avif"
    const { badge = {}, showBadge = true, selected = false } = $props()

    let isSelected = $derived(selected)
</script>

<div class="relative">
    <main class="group {isSelected ? 'outline-1 outline-red-600/30' : 'outline-none'} cursor-pointer flex flex-row items-center bg-white/2 hover:bg-white/5 border-white/10 rounded-md overflow-hidden">
        <div class="flex items-center px-3 relative justify-center">
            <input
                bind:checked={isSelected}
                type="checkbox"
                class="appearance-none w-5 h-5 rounded-full bg-black border border-white/20
                       cursor-pointer transition-colors
                       checked:bg-red-600 checked:border-red-600
                       checked:bg-[url('data:image/svg+xml;utf8,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2016%2016%22%20fill=%22none%22%20stroke=%22white%22%20stroke-width=%222.5%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22><path%20d=%22M3.5%208.5l3%203%206-7%22/></svg>')]
                       checked:bg-center checked:bg-no-repeat checked:bg-size-[70%]"
            >
        </div>
        <img alt="cover-art" src={CoverPlaceholder} class=" m-1 rounded-md w-7 md:w-9 overflow-hidden">
        <h1 class="opacity-70 truncate px-2 md:text-sm text-[10px] flex items-center gap-1">Lord of the Mysteries<Icon icon="material-symbols:arrow-outward-rounded"/></h1>
        
        <div class="flex items-center ml-auto px-3.5 gap-0.25">
            <button class="text-[20px] p-2 rounded-full hover:bg-white/5"><Icon icon="material-symbols:add"/></button>
            <button class="text-[20px] p-2 rounded-full hover:bg-white/5"><Icon icon="material-symbols:dashboard"/></button>
            <button class="text-[20px] p-2 rounded-full hover:bg-white/5"><Icon icon="material-symbols:more-vert"/></button>
        </div>
    </main>
</div>