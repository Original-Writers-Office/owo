<script lang="ts">
    import '../../layout.css';
    import type { LayoutProps } from '../../$types';
    let { children }: LayoutProps = $props();

    import Nav from "#lib/components/Elements/Nav.svelte"
</script>

<main class="flex flex-col mx-auto">
    <Nav />
    {@render children()}
</main>