<script lang="ts">
    import { marked } from "marked"
    import DOMPurify from 'isomorphic-dompurify';
    import CommunityGuidelines from "#lib/texts/terms-of-use/community_guidelines.md?raw"

    const html = marked.parse(CommunityGuidelines);
    const purified = DOMPurify.sanitize(html as string);
</script>

<main class="flex flex-col mx-auto p-10 opacity-70">
    <div class="min-h-screen md:min-w-150">
        <h1 class="text-[14px]">Terms of Use</h1>
        <h1 class="font-title text-7xl">Community Guidelines</h1>
        <p class="text-[12px]">Last Updated: December 2026</p>

        <article class="mt-10">
            {@html purified}
        </article>
    </div>
</main>
