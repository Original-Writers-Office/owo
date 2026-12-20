<script lang="ts">
    import Icon from "@iconify/svelte";

    import SearchResultWidget from "./SearchResult.svelte"
    
    let searchQueryString = $state("");
    let searchQueryResults = $state([]);

    let contentResults = $state([]);
    let accountResults = $state([]);
    let tagResults = $state([]);
</script>


<div class="relative">
    <main class="group bg-white/10 opacity-70 flex gap-0.5 p-1 rounded-full w-full md:min-w-70">
        <div class="aspect-square rounded-md p-2 text-ui">
            <Icon icon="material-symbols:search-rounded"/>
        </div>
        <input bind:value={searchQueryString} class="group-focus:opacity-100 outline-0 min-w-0 rounded-md py-1.5 px-1 w-full" placeholder="Search">
    </main>
    
    {#if searchQueryString.length > 0}
        <div class="absolute opacity-100 p-3 top-13 z-10 bg-neutral-800 rounded-xl min-h-20 w-full">
            {#if searchQueryResults.length == 0}
                <h1 class="opacity-70 px-1 text-[12px] truncate">No Results for '{searchQueryString}'</h1>
            {:else}
                <h1 class="opacity-70 px-1 text-[12px] truncate">Results for '{searchQueryString}'</h1>
            {/if}

            {#if tagResults.length > 0}
                <h2 class="px-1 py-2 mt-5 flex items-center gap-1"><span class="text-ui"><Icon icon="material-symbols:tag-rounded"/></span> Tags</h2>
                <div class="flex flex-wrap gap-0.75">
                    {#each accountResults as plausibleResult}
                        <SearchResultWidget type="TAG" data={plausibleResult}/>
                    {/each}
                </div>
            {/if}
            
            {#if contentResults.length > 0}
                <h2 class="px-1 py-2 mt-5 flex items-center gap-1"><span class="text-ui"><Icon icon="material-symbols:book-5-rounded"/></span> Novels</h2>
                <div class="flex flex-wrap gap-0.75">
                    {#each contentResults as plausibleResult}
                        <SearchResultWidget type="NOVEL" data={plausibleResult}/>
                    {/each}
                </div>
            {/if}
            
            {#if accountResults.length > 0}
                <h2 class="px-1 py-2 mt-5 flex items-center gap-1"><span class="text-ui"><Icon icon="material-symbols:account-circle"/></span> Users</h2>
                <div class="flex flex-wrap gap-0.75">
                    {#each accountResults as plausibleResult}
                        <SearchResultWidget type="USER" data={plausibleResult}/>
                    {/each}
                </div>
            {/if}
        </div>
    {/if}
</div>