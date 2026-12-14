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
    <main class="group bg-black/90 opacity-70 flex gap-0.5 p-1 rounded-md w-full md:min-w-85">
        <input bind:value={searchQueryString} class="group-focus:opacity-100 outline-0 min-w-0 rounded-md py-1.5 px-4 w-full" placeholder="Search">
        <button class="hover:bg-white/5 aspect-square rounded-md p-2 text-ui">
            <Icon icon="material-symbols:search-rounded"/>
        </button>
    
    </main>
    
    {#if searchQueryString.length > 0}
        <div class="absolute backdrop-blur-xl opacity-100 p-3 top-11 z-10 bg-black/90 rounded-b-md min-h-20 w-full">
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