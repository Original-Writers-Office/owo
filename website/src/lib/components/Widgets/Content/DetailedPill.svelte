<script>
    import Icon from '@iconify/svelte'
    import CoverPlaceholder from "#lib/assets/images/placeholder/cover.avif"
    const { badge = {}, showBadge = true } = $props()

    let isSelected = $state(false)
</script>

<div class="relative">
    <main class="group {isSelected ? 'outline-1 outline-red-600/30' : 'outline-none'} cursor-pointer flex flex-row items-center bg-white/2 hover:bg-white/5 border-white/10 rounded-md overflow-hidden">
        <div class="flex items-center px-3">
            <input bind:checked={isSelected} type="checkbox" class="accent-red-600 text-[20px] w-5 h-5 rounded-full hover:bg-white/5">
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