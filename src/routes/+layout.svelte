<script>
    import '../app.css';
    import Header from '$lib/header.svelte';
    import { page } from '$app/stores';
</script>

<svelte:head>
    <title>DSS Hitster</title>
</svelte:head>

{#if !$page.url.pathname.includes('/spel')}
    <Header />
{/if}

<main class:dark={$page.url.pathname === ('/')}>
    <slot />
</main>

<style>
    main {
        max-width: 1440px;
        min-height: 100svh;
        display: flex;
        justify-content: center;
        padding: 2.75rem 1.875rem 0 1.875rem;
        background-color: var(--color-white);
    }
    main.dark {
        background-color: var(--color-navy);
    }
</style>
