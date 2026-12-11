<script lang="ts">
    import Nav from "#lib/components/Elements/Nav.svelte";

    // Sections
    import HighestRatedSection from "#lib/components/Sections/Home/HighestRated.svelte";
    import MostPopularSection from "#lib/components/Sections/Home/MostPopular.svelte";
    import NewUpdatesSection from "#lib/components/Sections/Home/NewUpdates.svelte"
    import ReadingHistorySection from "#lib/components/Sections/Home/ReadingHistory.svelte"
    import RecentlyAddedSection from "#lib/components/Sections/Home/RecentlyAdded.svelte";
    import ShowcaseReelSection from "#lib/components/Sections/Home/ShowcaseReel.svelte";
</script>

<main class="flex-1 flex flex-col mx-auto gap-2 min-w-0">

    <!-- Navigation Section -->
    <Nav />

    <!-- Showcase Section? -->
    <section class="w-full min-h-20 min-w-0">
        <ShowcaseReelSection />
    </section>

    <!-- New Updates Section -->
    <section class="w-full min-h-20">
        <NewUpdatesSection />
    </section>

    <!-- Reading History Section -->
    <section class="w-full min-h-20 min-w-0">
        <ReadingHistorySection />
    </section>

    <!-- Most Popular Section -->
    <section class="w-full min-h-20 min-w-0">
        <MostPopularSection />
    </section>

    <!-- Recently Added Section -->
    <section class="w-full min-h-20 min-w-0">
        <RecentlyAddedSection />
    </section>

    <!-- Highest Rated Section -->
    <section class="w-full min-h-20">
        <HighestRatedSection />
    </section>

</main>
