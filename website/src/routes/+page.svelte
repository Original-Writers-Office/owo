<script lang="ts">
    import Nav from "#lib/components/Elements/Nav.svelte";

    // Sections
    import HighestRatedSection from "#lib/components/Sections/Home/HighestRated.svelte";
    import MostPopularSection from "#lib/components/Sections/Home/MostPopular.svelte";
    import NewUpdatesSection from "#lib/components/Sections/Home/NewUpdates.svelte"
    import RecentlyAddedSection from "#lib/components/Sections/Home/RecentlyAdded.svelte";
    import ShowcaseReelSection from "#lib/components/Sections/Home/ShowcaseReel.svelte";
</script>

<main class="flex-1 flex flex-col mx-auto gap-2">

    <!-- Navigation Section -->
    <Nav />

    <!-- Showcase Section? -->
    <section class="w-full min-h-20 bg-white/1">
        <ShowcaseReelSection />
    </section>

    <!-- New Updates Section -->
    <section class="w-full min-h-20 bg-white/1">
        <NewUpdatesSection />
    </section>

    <!-- Most Popular Section -->
    <section class="w-full min-h-20 bg-white/1">
        <MostPopularSection />
    </section>

    <!-- Recently Added Section -->
    <section class="w-full min-h-20 bg-white/1">
        <RecentlyAddedSection />
    </section>

    <!-- Highest Rated Section -->
    <section class="w-full min-h-20 bg-white/1">
        <HighestRatedSection />
    </section>

</main>
