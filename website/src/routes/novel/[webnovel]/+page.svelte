    <script lang="ts">
    import Tag from '#lib/components/Widgets/Tag.svelte'
    import Badge from '#lib/components/Widgets/Badge.svelte'
    import CoverPlaceholder from '#lib/assets/images/placeholder/cover.avif'
    import Icon from '@iconify/svelte';
    const { params } = $props();
    const novelSlug = $derived(params.webnovel);

    const genres = [
      "Romance",
      "Thriller",
      "Drama",
      "Fantasy"
    ]
</script>

<div class="flex flex-col mx-auto md:py-10 py-5 gap-5 md:px-20 min-w-0 w-full">

    <!-- TITLE (and alternative titles) -->
    <div class="min-w-0">
        <div class="text-[12px] opacity-redundant min-w-0 flex flex-wrap gap-0.5">
            <!-- <div class="flex flex-row">
                <p>Lord of the Mysteries,</p>
            </div>
            <div class="flex flex-row">
                <p>Lord of the Mysteries,</p>
            </div>
            <div class="flex flex-row">
                <p>Lord of the Mysteries,</p>
            </div>
            <div class="flex flex-row">
                <p>Lord of the Mysteries,</p>
            </div> -->
        </div>
        <h1 class="font-title opacity-normal text-2xl md:text-4xl min-w-0 max-w-220 line-clamp-2">Lord of Mysteries</h1>
    </div>

    <!-- COVER & Info -->
    <div class="min-w-0 flex flex-col md:flex-row mx-auto gap-5 md:gap-3 min-h-0 items-stretch">
        <img class="w-75 rounded-md border border-transparent hover:border-white/50 duration-ui" src={CoverPlaceholder} alt="Cover">
        <div class="flex flex-col max-w-full md:max-w-150 min-w-0 contain-inline-size md:contain-none gap-2 relative">

            <!-- GENRE / TAGS -->
            <div class="flex flex-col gap-2">

                <!-- GENRE -->
                <div class="flex items-center flex-wrap gap-2.75 line-clamp-1 overflow-hidden">
                    {#each genres as ContentGenre, i}
                        {#if i > 0}
                            <h1 class="text-[10px] opacity-redundant">
                                <Icon icon="material-symbols:asterisk-rounded" />
                            </h1>
                        {/if}
                        <Badge text={ContentGenre} theme="opacity-normal text-[12px]" />
                    {/each}
                </div>

                <!-- Tags -->
                <div class="flex flex-wrap gap-0.75 max-h-11.5 overflow-hidden">
                    <Badge text="Other Worldly Setting" theme="badge-tag" />
                    <Badge text="Reincarnation" theme="badge-tag" />
                    <Badge text="Power Fantasy" theme="badge-tag" />
                    <Badge text="Smart Male Lead" theme="badge-tag" />
                    <Badge text="W Yams" theme="badge-tag" />
                    <Badge text="Hawk Tuah" theme="badge-tag" />
                    <Badge text="Goated" theme="badge-tag" />
                    <Badge text="Must Read" theme="badge-tag" />
                    <Badge text="Primarily Adult Cast" theme="badge-tag" />
                    <Badge text="Divine Elements" theme="badge-tag" />
                    <Badge text="Divine Elements" theme="badge-tag" />
                    <Badge text="True Chad" theme="badge-tag" />
                    <Badge text="World in Danger" theme="badge-tag" />
                    <Badge text="True Chad" theme="badge-tag" />
                    <Badge text="Goated" theme="badge-tag" />
                    <Badge text="W Yams" theme="badge-tag" />
                    <Badge text="Power Fantasy" theme="badge-tag" />
                    <Badge text="Divine Elements" theme="badge-tag" />
                </div>

                <div class="flex items-center w-full gap-4">
                    <h1 class="text-[11px] opacity-mild hover:opacity-normal cursor-pointer flex items-center gap-0.5 rounded-md uppercase font-bold"><Icon icon="material-symbols:star"/> 8.76</h1>
                    <h1 class="text-[11px] opacity-mild hover:opacity-normal cursor-pointer flex items-center gap-0.5 rounded-md uppercase font-bold"><Icon icon="material-symbols:eye-tracking"/> 1.3M</h1>
                    <h1 class="text-[11px] opacity-mild hover:opacity-normal cursor-pointer flex items-center gap-0.5 rounded-md uppercase font-bold"><Icon icon="material-symbols:book"/>  240.3k</h1>
                    <button class="text-[11px] opacity-mild hover:opacity-normal cursor-pointer flex items-center gap-0.5 rounded-md uppercase font-bold"><Icon icon="material-symbols:info"/> Read More</button>
                </div>
            </div>

            <!-- INFORMATION -->
            <div class="border-y py-2 border-white/10 px-1">
                <div class="grid grid-cols-2 md:flex md:flex-row gap-5">
                    <div class="text-[14px] flex flex-col">
                        <h1 class="opacity-40 text-[10px] uppercase font-bold">Demographic</h1>
                        <h1 class="opacity-normal">Shounen</h1>
                    </div>
                    <div class="text-[14px] flex flex-col">
                        <h1 class="opacity-40 text-[10px] uppercase font-bold">Status</h1>
                        <h1 class="opacity-normal">Completed</h1>
                    </div>
                    <div class="text-[14px] flex flex-col">
                        <h1 class="opacity-40 text-[10px] uppercase font-bold">Published</h1>
                        <h1 class="opacity-normal">2019</h1>
                    </div>
                    <div class="text-[14px] flex flex-col">
                        <h1 class="opacity-40 text-[10px] uppercase font-bold">Author</h1>
                        <h1 class="opacity-normal max-w-50 truncate">Cuttlefish that loves Diving</h1>
                    </div>
                </div>
            </div>



            <!-- description -->
            <!-- truncate it and when user asks to view expanded description show a window -->
            <div class="flex flex-col gap-2 md:my-0 min-w-0">
                <div class="text-[12px] opacity-normal max-h-50 line-clamp-8">
                    From Yen Press:
                    In the storm of steam and machinery, who can achieve the extraordinary? In the fog of history and darkness, who whispers? When Zhou Mingrui wakes up bloody and dazed, he finds himself in a world of guns, factories, airships, and difference engines. But underneath the surface of all this industry, there exists a secret society revolving around potions, divination, sealed artifacts, and much more. As Zhou Mingrui tries to find out what brought him to this place, he quickly learns that mystery is lurking around every corner and danger is never far behind! This is the legend of the Fool. This is the legend of the Fool. This is the legend of the Fool. This is the legend of the Fool. This is the legend of the Fool. This is the legend of the Fool. This is the legend of the Fool. This is the legend of the Fool. This is the legend of the Fool. This is the legend of the Fool. This is the legend of the Fool. This is the legend of the Fool. This is the legend of the Fool. This is the legend of the Fool.
                </div>
                <div class="flex items-center">
                    <button class="text-[12px] opacity-normal hover:opacity-100 cursor-pointer flex items-center gap-0.5 duration-ui rounded-md">See More <Icon icon="material-symbols:arrow-forward-rounded"/></button>
                </div>
            </div>


            <!-- BUTTONS -->
            <div class="md:flex-1 md:relative w-full">
                <div class="md:absolute md:bottom-0 flex items-center gap-0.75 md:w-full contain-inline-size">
                    <button class="group p-2 md:px-3 md:py-2 justify-center bg-indigo-400 hover:invert cursor-pointer hover:bg-black duration-ui shrink-0 rounded-md flex items-center gap-1">
                        <span class="text-ui"><Icon icon="material-symbols:play-arrow-rounded" /></span>
                        <span class="text-[12px]">Start Reading</span>
                    </button>
                    <button class="p-2 md:px-3 md:py-2 justify-center hover:invert cursor-pointer hover:bg-black duration-ui border border-indigo-400 rounded-md flex items-center gap-0.75">
                        <span class="text-ui"><Icon icon="material-symbols:bookmark-outline" /></span><span class="hidden md:flex text-[12px]">Bookmark</span>
                    </button>
                    <button class="p-2 justify-center border hover:invert cursor-pointer hover:bg-black duration-ui border-indigo-400 rounded-md flex items-center gap-0.75">
                        <span class="text-ui"><Icon icon="material-symbols:star" /></span>
                    </button>
                    <button class="p-2 justify-center border hover:invert cursor-pointer hover:bg-black duration-ui border-indigo-400 rounded-md flex items-center gap-0.75">
                        <span class="text-ui"><Icon icon="material-symbols:info" /></span>
                    </button>
                    <button class="p-2 justify-center border hover:invert cursor-pointer hover:bg-black duration-ui border-indigo-400 rounded-md flex items-center gap-0.75">
                        <span class="text-ui"><Icon icon="material-symbols:share" /></span>
                    </button>
                </div>
            </div>
        </div>
    </div>
</div>
