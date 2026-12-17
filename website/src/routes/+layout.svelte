<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/images/knovel/eye.svg';
	import type { LayoutProps } from './$types';

	import Footer from "#lib/components/Sections/Footer.svelte"
	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Original Writers' Office - Read and Write Webnovels for Free!</title>
</svelte:head>

<main class="page">
    {@render children()}
</main>

<div class="bg text-text/75 flex-1 flex flex-col mx-auto gap-2 min-w-0 p-1 mt-10">
    <section class="min-w-0">
        <Footer />
    </section>
</div>