<script lang="ts">
    // Navbar
    import Nav from "#lib/components/Elements/Nav.svelte";
    import Footer from "#lib/components/Sections/Footer.svelte";
    
    // Sections
    import HighestRatedSection from "#lib/components/Sections/Home/HighestRated.svelte";
    import MostBookmarkedSection from "#lib/components/Sections/Home/MostBookmarked.svelte";
    import MostPopularSection from "#lib/components/Sections/Home/MostPopular.svelte";
    import NewUpdatesSection from "#lib/components/Sections/Home/NewUpdates.svelte"
    import ReadingHistorySection from "#lib/components/Sections/Home/ReadingHistory.svelte"
    import RecentlyAddedSection from "#lib/components/Sections/Home/RecentlyAdded.svelte";
    import ShowcaseReelSection from "#lib/components/Sections/Home/ShowcaseReel.svelte";

    // modules
    import { Application } from "#lib/modules/app.svelte.ts";

    // data
    import type { PageData } from "./$types";
    let { data }: { data: PageData } = $props()
    $effect(() => {
      if (data.session){
        Application.setSessionToken(data.session?.token as string)
        Application.user = data.user
      }
    })
</script>

<main class="flex-1 flex flex-col mx-auto gap-2 min-w-0">

    <!-- Navigation Section -->
    <Nav />

    <!-- Showcase Section? -->
    {#if Application.showShowcaseReel !== "HIDE"}
    <section class="w-full min-h-20 min-w-0">
        <ShowcaseReelSection />
    </section>
    {/if}

    <!-- New Updates Section -->
    <section class="w-full min-h-20">
        <NewUpdatesSection />
    </section>

    <!-- Reading History Section -->
    <section class="w-full min-h-20 min-w-0">
        <ReadingHistorySection />
    </section>

    <!-- Recently Added Section -->
    <section class="w-full min-h-20 min-w-0">
        <RecentlyAddedSection />
    </section>

    <!-- Most Popular Section -->
    <section class="w-full min-h-20 min-w-0">
        <MostPopularSection />
    </section>

    <!-- Highest Rated Section -->
    <section class="w-full min-h-20 min-w-0">
        <HighestRatedSection />
    </section>


    <!-- Recently Added Section -->
    <section class="w-full min-h-20 min-w-0">
        <MostBookmarkedSection />
    </section>

    <section class="min-w-0">
        <Footer />
    </section>
</main>
