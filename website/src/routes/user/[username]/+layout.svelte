<script lang="ts">
    import Nav from "#lib/components/Elements/Nav.svelte"
    import '../../layout.css';

    import type { Snippet } from 'svelte';
    let { children }: { children: Snippet} = $props();
</script>

<main class="flex flex-col mx-auto min-w-0 ">
    <Nav />
    {@render children()}
</main>