<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/images/knovel/eye.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Original Writers' Office - Read and Write Webnovels for Free!</title>
</svelte:head>

<main class="page">
    {@render children()}
</main>
