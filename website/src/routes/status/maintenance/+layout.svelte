<script lang="ts">
	import '../../layout.css';
	import favicon from '#lib/assets/images/knovel/eye.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>knovel - Read and Write Webnovels for Free!</title>
</svelte:head>

<main class="page">
    {@render children()}
</main>
