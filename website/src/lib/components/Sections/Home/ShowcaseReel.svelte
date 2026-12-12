<script>
    import Icon from "@iconify/svelte"
    import CoverPlaceholder from "#lib/assets/images/placeholder/cover.avif"
    import Badge from "#lib/components/Widgets/Badge.svelte";
    import Tag from "#lib/components/Widgets/Tag.svelte";

    // Modules
    import { Application } from "#lib/modules/app.svelte.ts";
</script>

<main class="p-2 max-w-full min-w-0 min-h-0 contain-inline-size bg-white/2 rounded-md">
    <!-- BAR -->
    <div class="flex">
        <h1 class="opacity-30 flex gap-1"><span class="text-ui"><Icon icon="material-symbols:camera"/></span>Showcase Reel</h1>
        <div class="flex ml-auto">
            <button onclick={() => {if(Application.showShowcaseReel !== "MINIMIZE"){Application.setShowcaseReel("MINIMIZE")}else{Application.setShowcaseReel("SHOW")}}}  class="text-ui opacity-70 hover:opacity-100"><Icon icon="material-symbols:minimize-rounded"/></button>
            <button onclick={() => Application.setShowcaseReel("HIDE")} class="text-ui opacity-70 hover:text-red-700"><Icon icon="material-symbols:close-rounded"/></button>
        </div>
    </div>

    <!-- Showcase -->
    {#if Application.showShowcaseReel !== "MINIMIZE"}
        <div class="py-5 flex max-h-full gap-1 items-center justify-self-center px-2">
            <img class="w-40 md:w-60" src={CoverPlaceholder} alt="Cover Page">
            <div class="px-4 flex flex-col">
                
                <!-- INFO -->
                <div class="flex flex-col">
                    <h1 class="text-3xl md:text-5xl w-full font-title max-w-55 line-clamp-2">Lord of Mysteries </h1>
                    <!-- Badges -->
                    <div class="flex flex-wrap gap-1 text-[12px]">
                        <Badge theme="badge-sly" text="Completed" />
                    </div>
                    
                    <!-- Truncated Summary -->
                    <div class="min-h-30 max-w-45 my-0.5 md:my-1">
                        <p class="line-clamp-8 text-[8px] md:text-[10px]">
                            In the storm of steam and machinery, who can achieve the extraordinary? In the fog of history and darkness, who whispers? When Zhou Mingrui wakes up bloody and dazed, he finds himself in a world of guns, factories, airships, and difference engines. But underneath the surface of all this industry, there exists a secret society revolving around potions, divination, sealed artifacts, and much more. As Zhou Mingrui tries to find out what brought him to this place, he quickly learns that mystery is lurking around every corner and danger is never far behind! This is the legend of the Fool.
                        </p>
                    </div>
                    
                    <div class="opacity-70 flex flex-wrap w-full md:max-w-55 gap-0.5 md:mt-2.5 overflow-y-auto min-h-0">
                        <Tag tag="Romance" />
                        <Tag tag="Drama" />
                        <Tag tag="Action" />
                        <Tag tag="Adventure" />
                        <Tag tag="Supernatural" />
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Pagination -->
        <div class="text-center opacity-30">
            <button><Icon icon="material-symbols:circle-outline"/></button>
            <button><Icon icon="material-symbols:circle"/></button>
            <button><Icon icon="material-symbols:circle-outline"/></button>
            <button><Icon icon="material-symbols:circle-outline"/></button>
            <button><Icon icon="material-symbols:circle-outline"/></button>
            <button><Icon icon="material-symbols:circle-outline"/></button>
        </div>
    {/if}
</main>
