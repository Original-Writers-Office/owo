<script lang="ts">
    import Tag from '#lib/components/Widgets/Tag.svelte'
    import Badge from '#lib/components/Widgets/Badge.svelte'
    import Nav from '#lib/components/Elements/Nav.svelte'
    import CoverPlaceholder from '#lib/assets/images/placeholder/cover.avif'
    
    const { params } = $props();
    const novelSlug = params.webnovel;
</script>

<main class="flex flex-col gap-3 items-center mx-auto min-w-0">
    <Nav />

    <div class="min-w-0 min-h-0 flex md:flex-row flex-col gap-2.5">
        <button class="mx-auto w-[70%] md:w-130 cursor-pointer hover:border-white/30 overflow-hidden border-2 border-transparent rounded-md">
            <img class="" src={CoverPlaceholder} alt="Cover"/>
        </button>

        <!-- NOVEL INFORMATION -->
        <div class="flex flex-col min-w-0 w-full">
            <h1 class="text-3xl text-center md:text-left md:text-5xl w-full font-title line-clamp-2">Lord of Mysteries </h1>
            <!-- Badges -->
            <div class="flex flex-wrap gap-1 justify-center md:justify-start text-[12px]">
                <Badge theme="badge-sly" text="Completed" />
            </div>
            
            <!-- Truncated Summary -->
            <div class="my-0.5 md:my-5 min-w-0 px-5 py-2 md:px-0">
                <p class="justify-center max-w-full md:max-w-70 text-[12px] md:text-sm">
                    In the storm of steam and machinery, who can achieve the extraordinary? In the fog of history and darkness, who whispers? When Zhou Mingrui wakes up bloody and dazed, he finds himself in a world of guns, factories, airships, and difference engines. But underneath the surface of all this industry, there exists a secret society revolving around potions, divination, sealed artifacts, and much more. As Zhou Mingrui tries to find out what brought him to this place, he quickly learns that mystery is lurking around every corner and danger is never far behind! This is the legend of the Fool.
                </p>
            </div>
            
            <div class="opacity-70 px-5 md:px-0 flex flex-wrap w-full md:max-w-55 gap-0.5 md:mt-2.5 overflow-y-auto min-h-0">
                <Tag tag="Romance" />
                <Tag tag="Drama" />
                <Tag tag="Action" />
                <Tag tag="Adventure" />
                <Tag tag="Supernatural" />
            </div>
        
        </div>
    </div>
</main>