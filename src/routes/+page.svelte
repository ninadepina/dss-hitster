<script>
    import { onMount } from 'svelte';

    onMount(() => {});
</script>

<div class="container--home">
    <div class="blur">
        <img src="/logo.svg" alt="" />
    </div>
    <img src="/speaker.svg" alt="speaker from a boombox" class="img--speaker" />

    <a href="/spel">Spel starten</a>
</div>

<style>
    .container--home {
        max-width: 24rem;
        height: 100%;
        display: grid;
        /* grid-template-rows: 1.75fr 1fr 1fr; */
        grid-template-rows: 1fr 1fr auto;
        justify-items: center;
        align-self: center;
    }

    .container--home img {
        width: 100%;
        height: auto;
    }
    .img--speaker {
        margin-top: -10rem;
    }

    .blur {
        align-self: flex-end;
        padding-bottom: 3rem;
        background: #05161c;
        background: linear-gradient(
            180deg,
            rgba(5, 22, 28, 1) 0%,
            rgba(5, 22, 28, 1) 69%,
            rgba(5, 22, 28, 0) 100%
        );
        z-index: 2;
    }

    .container--home a {
        width: 100%;
        height: fit-content;
        padding: 0.5rem 2rem;
        font-weight: 500;
        text-align: center;
        text-transform: uppercase;
        background-color: var(--color-white);
        border-radius: 0.9375rem;
    }
    @media (min-width: 400px) {
        .container--home a {
            margin-block: 3rem;
        }
    }
</style>
