<script>
    import { page } from '$app/stores';
</script>

<header class:dark={$page.url.pathname === '/'}>
    <div class="header-container">
        <nav>
            <a href="/" class:active={$page.url.pathname === '/'}>Hitster</a>
            <a
                href="/uitleg"
                class:active={$page.url.pathname.includes('/uitleg')}>Uitleg</a
            >
            <a
                href="/overzicht"
                class:active={$page.url.pathname.includes('/overzicht')}
                >Overzicht</a
            >
        </nav>
    </div>
</header>

<style>
    header {
        position: fixed;
        width: 100%;
        display: flex;
        justify-content: center;
        padding: 0.875rem 1.875rem;
        background-color: var(--color-white);
        z-index: 99;
    }
    header.dark {
        background-color: var(--color-navy);
    }

    div.header-container {
        width: 100%;
        max-width: 1440px;
        display: flex;
        justify-content: flex-end;
    }

    nav {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    nav a {
        display: inline;
        position: relative;
        font-size: 0.875rem;
    }
    nav a::after {
        content: '';
        position: absolute;
        z-index: -1;
        right: 0;
        bottom: -3px;
        width: 0;
        height: 1px;
        background-color: var(--font-color);
        transition-property: width;
        transition: 0.3s ease-out;
    }
    nav a:hover::after,
    nav a:focus::after,
    nav a.active::after {
        left: 0;
        right: auto;
        width: 100%;
    }
    header.dark a {
        color: var(--color-white);
    }
    header.dark a::after {
        background-color: var(--color-white);
    }

    @media (min-width: 600px) {
        nav {
            gap: 2rem;
        }
    }
</style>
