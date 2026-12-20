<script lang="ts">
    import { scale } from "svelte/transition"
    import { cubicOut } from "svelte/easing"
    import Icon from "@iconify/svelte"
    import ProfilePicPlaceholder from "#lib/assets/images/placeholder/profile.webp"
    import { authClient } from "#lib/modules/auth-client.ts"
    import { GlobalIconography } from "#lib/modules/app.svelte.ts"
    import { getApplication } from "#lib/modules/app.svelte.ts"
    const app = getApplication()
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

    async function logOut() {
      open = false
      await authClient.signOut();
      app.setSessionToken("");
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
        class="cursor-pointer hover:bg-white/7 rounded-full w-10 overflow-hidden md:w-12 flex items-center"
        aria-haspopup="menu"
        aria-expanded={open}
        onclick={() => (open = !open)}
    >
        {#if app.user?.image}
            <img referrerpolicy="no-referrer" alt={`${app.user?.username}'s profile`} class="rounded-full pointer-events-none md:w-12" src={app.user?.image} />
        {:else}
            <img referrerpolicy="no-referrer" alt="Your Profile-Pic" class="rounded-full pointer-events-none md:w-12" src={ProfilePicPlaceholder} />
        {/if}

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
                        {#if app.user}
                            
                            <div class="pb-1.5 border-b border-white/15">
                                <a href={`/user/${app.user?.username}`} role="menuitem" class="flex items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon={GlobalIconography['Profile']} /> Profile
                                </a>
                                <button role="menuitem" class="flex md:hidden items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon={GlobalIconography['Create']} /> Create
                                </button>
                            </div>
                            <div class="py-1.5 border-b border-white/15">
                                <button role="menuitem" class="flex items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon={GlobalIconography['Your Novels']} /> Your Novels
                                </button>
                                <button role="menuitem" class="flex items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon={GlobalIconography['Dashboard']} /> Dashboard
                                </button>
                                <button role="menuitem" class="flex items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon={GlobalIconography['Analytics']} /> Analytics
                                </button>
                            </div>
                            <div class="py-1.5 border-b border-white/15">
                                <a href="/terms-of-use/community-guidelines" role="menuitem" class="flex items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon={GlobalIconography['Community Guidelines']} /> Community Guide
                                </a>
                                <a href="/terms-of-use/community-guidelines" role="menuitem" class="flex items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon={GlobalIconography['Publishing Guidelines']} /> Publish Guidelines
                                </a>
                                <button role="menuitem" class="flex items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon={GlobalIconography['Content Rules']}/> Content Rules
                                </button>
                                <a href="/terms-of-use/privacy-policy" role="menuitem" class="flex items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon={GlobalIconography['Privacy Policy']} /> Privacy Policy
                                </a>
                            </div>
                            <div class="py-1.5 border-white/15">
                                <button role="menuitem" class="flex items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon="material-symbols:bookmark"/> Bookmarks
                                </button>
                                <button role="menuitem" class="flex items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon="material-symbols:temp-preferences-eco"/> Site Preferences
                                </button>
                                <button role="menuitem" class="flex items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon="material-symbols:settings"/> Settings
                                </button>
                                <button onclick={() => logOut()} role="menuitem" class="flex items-center gap-1.5 hover:text-red-500 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                    <Icon class="text-[13px]" icon="material-symbols:logout-rounded"/> Log Out
                                </button>
                            </div>
                        {:else}
                            <a href="/login" role="menuitem" class="flex items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                <Icon class="text-[13px]" icon="material-symbols:login"/> Login
                            </a>
                            <a href="/sign-up" role="menuitem" class="flex items-center gap-1.5 hover:opacity-100 w-full cursor-pointer text-[12px] py-1.5 px-2 rounded-md opacity-70">
                                <Icon class="text-[13px]" icon="material-symbols:person-add-rounded"/> Create Account
                            </a>
                        {/if}
                </div>
            </div>
        </div>
    {/if}
</div>