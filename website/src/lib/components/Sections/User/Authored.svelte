<script>
    import Icon from '@iconify/svelte'
    import DetailedPill from '#lib/components/Widgets/Content/DetailedPill.svelte';
</script>

<main class="flex mx-auto flex-col w-full rounded-md overflow-hidden min-w-0">
    <div class="flex gap-1 w-full min-w-0 p-1 pr-3.5 md:px-1 rounded-full">
        
        <div class="flex items-center px-3 cursor-pointer rounded-full overflow-hidden">
            <input type="checkbox" class="bg-black accent-red-600 text-[20px] w-5 h-5 rounded-full hover:bg-white/5">
        </div>
        
        <div class="flex-1 w-full outline-0 rounded-full bg-white/10 overflow-hidden">
            <input class="px-4.5 py-2.5 w-full" placeholder="Search">
        </div>

        <div class="flex items-center opacity-70 px-2.5 cursor-pointer hover:bg-white/15 rounded-full overflow-hidden">
            <div class="text-[20px] md:text-ui">
                <Icon icon="material-symbols:add" />
            </div>
            <h1 class="hidden md:flex">Create</h1>
        </div>
        
        <div class="flex items-center opacity-70 px-2.5 cursor-pointer hover:bg-white/15 rounded-full overflow-hidden">
            <div class="text-[20px] md:text-ui">
                <Icon icon="material-symbols:filter-alt" />
            </div>
        </div>
        
        <div class="flex items-center opacity-70 px-2.5 cursor-pointer hover:bg-white/15 rounded-full overflow-hidden">
            <div class="text-[20px] md:text-ui">
                <Icon icon="material-symbols:settings" />
            </div>
        </div>
    </div>

    <div class="flex flex-col gap-1 w-full min-w-0 p-1 rounded-md">
        <DetailedPill />
        <DetailedPill />
        <DetailedPill />
        <DetailedPill />
        <DetailedPill />
        <DetailedPill />
    </div>
</main>