<script lang="ts">
    import ProfilePicPlaceholder from "#lib/assets/images/placeholder/profile.webp"
    import { timeAgo } from "#lib/modules/functions.ts"
    import type { PageData } from './$types';
    import Icon from "@iconify/svelte"

    // Sections
    import Authored from "#lib/components/Sections/User/Authored.svelte";
    import Bookmarks from "#lib/components/Sections/User/Bookmarks.svelte";
    import Comments from "#lib/components/Sections/User/Comments.svelte";
    import Reviews from "#lib/components/Sections/User/Reviews.svelte";

    let displayToggle: "AUTHORED" | "BOOKMARKS" | "REVIEWS" | "COMMENTS" | null = $state("AUTHORED")
    function setDisplay(display: "AUTHORED" | "BOOKMARKS" | "REVIEWS" | "COMMENTS" | null) {
      displayToggle = display;
    }


    let { data }: { data: PageData} = $props()
</script>

<main class="flex flex-col mx-auto py-5 gap-2">

    <!-- USER INFO -->
    <div class="flex items-center gap-4 min-w-0 md:my-5 mx-auto">
        <img alt="profile-pic" class="w-30 h-30 rounded-full" src={(data.queryUserData[0].image !== null ? data.queryUserData[0].image : ProfilePicPlaceholder)} />
        <div class="min-w-0">
            <h1 class="p-2">@{data.params?.username}</h1>
            <div class="opacity-30 px-2">
                Joined {timeAgo(data.queryUserData[0].createdAt)}
            </div>
            <div class="opacity-30 p-2">
                {data.queryUserData[0].karma} Karma
            </div>
        </div>
    </div>

    <div class="p-2 grid justify-items-center grid-cols-4 md:min-w-130 min-w-0 mx-auto gap-x-2">
        {#if displayToggle === "AUTHORED"}
            <button onclick={() => setDisplay("AUTHORED")} class="flex items-center gap-2 opacity-100 cursor-pointer p-2.5 md:text-xl text-[20px] md:bg-transparent bg-white/10 rounded-full text-center"><Icon icon="material-symbols:ink-pen"/> <span class="hidden md:flex">Authored</span></button>
        {:else}
            <button onclick={() => setDisplay("AUTHORED")} class="flex items-center gap-2 opacity-50 hover:opacity-80 cursor-pointer p-2.5 md:text-xl text-[20px] md:bg-transparent bg-white/10 rounded-full text-center"><Icon icon="material-symbols:ink-pen"/> <span class="hidden md:flex">Authored</span></button>
        {/if}

        {#if displayToggle === "BOOKMARKS"}
            <button onclick={() => setDisplay("BOOKMARKS")} class="flex items-center gap-2 opacity-100 cursor-pointer p-2.5 md:text-xl text-[20px] md:bg-transparent bg-white/10 rounded-full text-center"><Icon icon="material-symbols:checklist-rtl"/><span class="hidden md:flex">Bookmarks</span></button>
        {:else}
            <button onclick={() => setDisplay("BOOKMARKS")} class="flex items-center gap-2 opacity-50 hover:opacity-80 cursor-pointer p-2.5 md:text-xl text-[20px] md:bg-transparent bg-white/10 rounded-full text-center"><Icon icon="material-symbols:checklist-rtl"/><span class="hidden md:flex">Bookmarks</span></button>
        {/if}

        {#if displayToggle === "REVIEWS"}
            <button onclick={() => setDisplay("REVIEWS")} class="flex items-center gap-2 opacity-100 cursor-pointer p-2.5 md:text-xl text-[20px] md:bg-transparent bg-white/10 rounded-full text-center"><Icon icon="material-symbols:reviews-sharp"/><span class="hidden md:flex">Reviews</span></button>
        {:else}
            <button onclick={() => setDisplay("REVIEWS")} class="flex items-center gap-2 opacity-50 hover:opacity-80 cursor-pointer p-2.5 md:text-xl text-[20px] md:bg-transparent bg-white/10 rounded-full text-center"><Icon icon="material-symbols:reviews-sharp"/><span class="hidden md:flex">Reviews</span></button>
        {/if}

        {#if displayToggle === "COMMENTS"}
            <button onclick={() => setDisplay("COMMENTS")} class="flex items-center gap-2 opacity-100 cursor-pointer p-2.5 md:text-xl text-[20px] md:bg-transparent bg-white/10 rounded-full text-center"><Icon icon="material-symbols:send-rounded"/><span class="hidden md:flex">Comments</span></button>
        {:else}
            <button onclick={() => setDisplay("COMMENTS")} class="flex items-center gap-2 opacity-50 hover:opacity-80 cursor-pointer p-2.5 md:text-xl text-[20px] md:bg-transparent bg-white/10 rounded-full text-center"><Icon icon="material-symbols:send-rounded"/><span class="hidden md:flex">Comments</span></button>
        {/if}
    </div>

    <div class="min-w-0">
        {#if displayToggle === "AUTHORED"}
            <Authored />
        {:else if displayToggle === "BOOKMARKS"}
            <Bookmarks />
        {:else if displayToggle === "COMMENTS"}
            <Comments />
        {:else if displayToggle === "REVIEWS"}
            <Reviews />
        {/if}
    </div>
</main>
