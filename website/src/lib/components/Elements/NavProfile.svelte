<script lang="ts">
    import { Application } from "#lib/modules/app.svelte.ts"
    import { scale } from "svelte/transition"
    import { cubicOut } from "svelte/easing"
    import Icon from "@iconify/svelte"
    import ProfilePicPlaceholder from "#lib/assets/images/placeholder/profile.webp"
    import { authClient } from "#lib/modules/auth-client.ts"
    
    let open = $state(false)
    let container: HTMLDivElement

    function handleWindowClick(e: Event) {
        if (open && container && !container.contains(e.target)) {
            open = false
        }
    }

    function handleKeydown(e: KeyboardEvent) {
        if (e.key === "Escape") open = false
    }

    async function logOut() {
      open = false
      await authClient.signOut();
      Application.setSessionToken("");
      window.location.href = "/"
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
        onclick={() => (open = true)}
    >
        {#if Application.user.image}
            <img alt="Your Profile-Pic" class="pointer-events-none md:w-12" src={Application.user.image} />
        {:else}
            <img alt="Your Profile-Pic" class="pointer-events-none md:w-12" src={ProfilePicPlaceholder} />
        {/if}
    </button>

    {#if open}
        <div class="absolute pt-2 right-0 ">
            <div
                role="menu"
                transition:scale={{ duration: 150, start: 0.9, easing: cubicOut }}
                class="flex flex-col gap-1
                       bg-neutral-900 p-2 rounded-md shadow-lg text-start w-40"
            >
                <div class="flex flex-col px-1.5">
                        {#if Application.sessionToken.length > 0}
                            <div class="pb-1.5 border-b border-white/15">
                                <a href={`/user/${Application.user?.username}`} role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon="material-symbols:person"/> Profile
                                </a>
                                <button role="menuitem" class="flex md:hidden items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon="material-symbols:add"/> Create
                                </button>
                            </div>
                            <div class="py-1.5 border-b border-white/15">
                                <button role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon="material-symbols:book-2-rounded"/> Your Novels
                                </button>
                                <button role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon="material-symbols:dashboard"/> Dashboard
                                </button>
                                <button role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon="material-symbols:analytics"/> Analytics
                                </button>
                            </div>
                            <div class="pt-1.5 border-white/15">
                                <button role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon="material-symbols:bookmark"/> Bookmarks
                                </button>
                                <button role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon="material-symbols:temp-preferences-eco"/> Site Preferences
                                </button>
                                <button role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon="material-symbols:settings"/> Settings
                                </button>
                                <button onclick={() => logOut()} role="menuitem" class="flex items-center gap-1.5 hover:bg-red-500/70 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon="material-symbols:logout-rounded"/> Log Out
                                </button>
                    </div>
                        {:else}
                            <a href="/login" role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                                <Icon class="text-[13px]" icon="material-symbols:login"/> Login
                            </a>
                            <a href="/sign-up" role="menuitem" class="flex items-center gap-1.5 hover:bg-white/5 w-full cursor-pointer text-[12px] p-1 rounded-md opacity-70">
                                <Icon class="text-[13px]" icon="material-symbols:person-add-rounded"/> Create Account
                            </a>
                        {/if}
                </div>
            </div>
        </div>
    {/if}
</div>