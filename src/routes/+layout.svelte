<script>
    import '../app.css';
    // import Header from '$lib/header.svelte';
    import { page } from '$app/stores';

    $: currentPath = $page.url.pathname;
    $: isHome = currentPath === '/';
    $: isGame = currentPath === '/spel';
</script>

<svelte:head>
    <title>DSS Hitster</title>
</svelte:head>

<!-- {#if !$page.url.pathname.includes('/spel')}
    <Header />
{/if} -->

<main class:navy={isHome} class:black={isGame}>
    <slot />
</main>

<style>
    main {
        min-height: 100svh;
        display: flex;
        justify-content: center;
        padding: 2.75rem 1.875rem 0 1.875rem;
        background-color: var(--color-white);
        transition: box-shadow 0.9s cubic-bezier(0.25, 0.8, 0.25, 1);
    }
    main.black {
        background-color: var(--color-black);
    }
    main.navy {
        background-color: var(--color-navy);
    }

    main:has(.card--artiest) {
        box-shadow: 0px 0px 50px 0px var(--color-artiest) inset;
    }
    main:has(.card--titel) {
        box-shadow: 0px 0px 50px 0px var(--color-titel) inset;
    }
    main:has(.card--jaartal-exact) {
        box-shadow: 0px 0px 50px 0px var(--color-jaartal-exact) inset;
    }
    main:has(.card--jaartal-ongeveer) {
        box-shadow: 0px 0px 50px 0px var(--color-jaartal-ongeveer) inset;
    }
    main:has(.card--decennium) {
        box-shadow: 0px 0px 50px 0px var(--color-decennium) inset;
    }
</style>
