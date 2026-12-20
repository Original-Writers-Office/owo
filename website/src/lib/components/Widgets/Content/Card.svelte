<script>
    import CoverPlaceholder from "#lib/assets/images/placeholder/cover.avif"
    const { hideTitle = false, showDetails = true } = $props()
    import Icon from "@iconify/svelte";

    // Flags
    import LangEN from "#lib/assets/images/flags/gb.svg"
    import { goto } from "$app/navigation";

    function handleClick() {
      goto('/novel/lord-of-mysteries')
    }
</script>

<button onclick={() => handleClick()} class="group group-hover:outline-white/50 cursor-pointer flex flex-col w-1/3 md:w-[calc(16.667%-4px)] p-1 shrink-0 snap-start rounded-md">
    <div class="relative overflow-hidden rounded-md outline-2 outline-transparent group-hover:outline-white/50">
        <img alt="cover-art" src={CoverPlaceholder} class="w-full shrink-0 snap-start overflow-hidden">

        {#if showDetails}

            <!-- rating / views / language -->
            <div class="absolute bottom-0 -left-0.5 flex flex-row">
                <div class="flex items-center px-1 py-0.5 bg-yellow-700 skew-x-10 text-[8px]">
                    <div class="-skew-x-10">
                        <div class="flex items-center gap-1"><Icon icon="material-symbols:star" /> 8.76</div>
                    </div>
                </div>
                <div class="flex items-center px-1 py-0.5 bg-violet-600 skew-x-10 text-[8px]">
                    <div class="-skew-x-10">
                        <div class="flex items-center gap-1"><Icon icon="material-symbols:eye-tracking" /> 1.3M</div>
                    </div>
                </div>
                <div class="flex items-center px-1 py-0.5 bg-[#57C785] skew-x-10 text-[8px]">
                    <div class="-skew-x-10">
                        <img class="w-4" src={LangEN} alt="lang-en">
                    </div>
                </div>
            </div>
        {/if}
    </div>
    {#if !hideTitle}
        <div class="w-full overflow-hidden line-clamp-2">
            <h1 class="opacity-70 group-hover:opacity-100 text-[13px]">Lord of Mysteries</h1>
        </div>
    {/if}
</button>
