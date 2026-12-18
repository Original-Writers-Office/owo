<script lang="ts">
    import '../../layout.css'
    import type { Snippet } from "svelte";
    let { children }: { children: Snippet } = $props()
</script>

<svelte:head>
    <title>knovel - Work in Progress</title>
</svelte:head>

<main>
    {@render children()}
</main>