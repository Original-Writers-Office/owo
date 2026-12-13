<script lang="ts">
    import { scale } from "svelte/transition"
    import { cubicOut } from "svelte/easing"
    import Icon from "@iconify/svelte"
    import ProfilePicPlaceholder from "#lib/assets/images/placeholder/profile.webp"

    let open = $state(false)
    let container: any

    function handleWindowClick(e: Event) {
        if (open && container && !container.contains(e.target)) {
            open = false
        }
    }

    function handleKeydown(e: Event) {
        if (e.key === "Escape") open = false
    }
</script>

<svelte:window onclick={handleWindowClick} onkeydown={handleKeydown} />

<div bind:this={container} class="relative z-50">
    <button
        class="cursor-pointer hover:bg-white/7 rounded-full overflow-hidden w-12 flex items-center"
        aria-haspopup="menu"
        aria-expanded={open}
        onclick={() => (open = !open)}
    >
        <img alt="Your Profile-Pic" class="w-12" src={ProfilePicPlaceholder} />
    </button>

    {#if open}
        <div class="absolute top-14 right-0 ">
            <div
                role="menu"
                transition:scale={{ duration: 150, start: 0.9, easing: cubicOut }}
                class="flex flex-col gap-1 min-w-35
                       bg-neutral-900 p-2 rounded-md shadow-lg"
            >
                <div class="flex flex-col">
                    <div class="pb-1.5 border-b border-white/15">
                        <button role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                            <Icon class="text-[13px]" icon="material-symbols:settings"/> Profile
                        </button>
                    </div>
                    <div class="py-1.5 border-b border-white/15">
                        <button role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                            <Icon class="text-[13px]" icon="material-symbols:settings"/> Your Novels
                        </button>
                        <button role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                            <Icon class="text-[13px]" icon="material-symbols:settings"/> Dashboard
                        </button>
                        <button role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                            <Icon class="text-[13px]" icon="material-symbols:settings"/> Analytics
                        </button>
                    </div>
                    <div class="pt-1.5 border-white/15">
                        <button role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                            <Icon class="text-[13px]" icon="material-symbols:settings"/> Bookmarks
                        </button>
                        <button role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                            <Icon class="text-[13px]" icon="material-symbols:settings"/> Site Preferences
                        </button>
                        <button role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                            <Icon class="text-[13px]" icon="material-symbols:settings"/> Settings
                        </button>
                        <button role="menuitem" class="flex items-center gap-1.5 hover:bg-red-500/70 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                            <Icon class="text-[13px]" icon="material-symbols:logout-rounded"/> Log Out
                        </button>
                    </div>
                </div>
            </div>
        </div>
    {/if}
</div>