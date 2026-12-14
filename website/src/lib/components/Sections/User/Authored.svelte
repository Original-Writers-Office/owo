<script>
    import Icon from '@iconify/svelte'
    import DetailedPill from '#lib/components/Widgets/Content/DetailedPill.svelte';
    import { Application } from '#lib/modules/app.svelte.ts';

    let { data, isViewingSelf = false } = $props();
    let selectAll = $state(false);
</script>

<main class="flex mx-auto max-w-full flex-col rounded-md overflow-hidden min-w-0">
    <div class="flex gap-1 max-w-full min-w-0 py-2 px-1 md:px-1 rounded-full">

        <div class="flex items-center px-3 relative justify-center">
            <input
                bind:checked={selectAll}
                type="checkbox"
                class="appearance-none w-5 h-5 rounded-full bg-black border border-white/20
                       cursor-pointer transition-colors
                       checked:bg-red-600 checked:border-red-600
                       checked:bg-[url('data:image/svg+xml;utf8,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2016%2016%22%20fill=%22none%22%20stroke=%22white%22%20stroke-width=%222.5%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22><path%20d=%22M3.5%208.5l3%203%206-7%22/></svg>')]
                       checked:bg-center checked:bg-no-repeat checked:bg-size-[70%]"
            >
        </div>

        <div class="flex-1 w-full outline-0 rounded-full bg-white/10 overflow-hidden">
            <input class="px-4.5 py-2.5 w-full" placeholder="Search">
        </div>

        {#if isViewingSelf}
            <div class="flex items-center opacity-70 px-2.5 cursor-pointer hover:bg-white/15 rounded-full overflow-hidden">
                <div class="text-[20px] md:text-ui">
                    <Icon icon="material-symbols:add" />
                </div>
                <h1 class="hidden md:flex">Create</h1>
            </div>
        {/if}
        
        <div class="flex items-center opacity-70 px-2.5 cursor-pointer hover:bg-white/15 rounded-full overflow-hidden">
            <div class="text-[20px] md:text-ui">
                <Icon icon="material-symbols:filter-alt" />
            </div>
        </div>

        {#if isViewingSelf}
            <div class="flex items-center opacity-70 px-2.5 cursor-pointer hover:bg-white/15 rounded-full overflow-hidden">
                <div class="text-[20px] md:text-ui">
                    <Icon icon="material-symbols:settings" />
                </div>
            </div>
        {/if}
    </div>

    <div class="flex flex-col gap-1 w-full min-w-0 p-1 rounded-md">
        <DetailedPill selected={selectAll} />
        <DetailedPill selected={selectAll} />
        <DetailedPill selected={selectAll} />
        <DetailedPill selected={selectAll} />
        <DetailedPill selected={selectAll} />
        <DetailedPill selected={selectAll} />
    </div>
</main>
