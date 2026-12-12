<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
    import Footer from '#lib/components/Sections/Footer.svelte';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Original Writers' Office - Read and Write Webnovels for Free!</title>
</svelte:head>

<main class="page">
    {@render children()}
</main>
<Footer />