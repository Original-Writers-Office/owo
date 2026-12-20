<script>
    import KnovelWordmark from '#lib/assets/images/knovel/logo.svg'
    import Icon from '@iconify/svelte';
</script>

<div class="flex flex-col items-center justify-center gap-6 min-h-screen w-full px-4">
    <div class="flex items-center justify-center gap-3 md:gap-5 opacity-70">
        <img class="w-20 md:w-48 shrink-0" src={KnovelWordmark} alt="knovel" />
        <Icon icon="material-symbols:asterisk-rounded" />
        <h1 class="text-[20px] md:text-3xl font-title uppercase whitespace-nowrap">Work in Progress</h1>
    </div>

    <a
        href="https://github.com/dhruvmane/knovel"
        target="_blank"
        rel="noopener noreferrer"
        class="opacity-70 hover:opacity-100 transition-opacity flex gap-2 items-center"
    >
        <Icon icon="akar-icons:github-fill" /> Github
    </a>
</div>
