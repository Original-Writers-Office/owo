<script lang="ts">
    import { scale } from "svelte/transition"
    import { cubicOut } from "svelte/easing"
    import Icon from "@iconify/svelte"
    import { getApplication } from "#lib/modules/app.svelte.ts";

    const app = getApplication()
    let { sections = [], children } = $props()
    
    let open = $state(false)
    let container: HTMLDivElement

    function handleWindowClick(e: Event) {
        if (open && container && !container.contains(e.target as Node)) {
            open = false
        }
    }

    function handleKeydown(e: KeyboardEvent) {
        if (e.key === "Escape") open = false
    }

</script>

<svelte:window onclick={handleWindowClick} onkeydown={handleKeydown} />

<div 
    bind:this={container} 
    class="relative z-50"
    role="presentation"
    onmouseenter={() => (open = true)}
    onmouseleave={() => (open = false)}>
    <button
        class="cursor-pointer hover:bg-white/7 rounded-full overflow-hidden w-10 md:w-12 flex items-center"
        aria-haspopup="menu"
        aria-expanded={open}
        onclick={() => (open = !open)}
    >
        {@render children()}
    </button>

    {#if open}
        <div class="absolute pt-2 right-0 ">
            <div
                role="menu"
                transition:scale={{ duration: 150, start: 0.9, easing: cubicOut }}
                class="flex flex-col gap-1
                       bg-neutral-800 p-2 rounded-md shadow-lg text-start w-45"
            >
                <div
                    aria-hidden="true"
                    class="absolute top-1 right-3.5 md:right-4.75 size-2.5 rotate-45 bg-neutral-800"
                ></div>
                <div class="flex flex-col px-1.5">
                    {#each sections as SectionButtons}
                        <div class="pb-1.5 border-white/15">
                            {#each SectionButtons as Button}
                                <button onclick={() => Button.action()} role="menuitem" class="flex items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon={Button.Icon} /> {Button.label}
                                </button>
                            {/each}
                        </div>
                    {/each}
                </div>
            </div>
        </div>
    {/if}
</div>