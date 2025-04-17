<script>
    import Card from '$lib/components/Card.svelte';

    import { onMount } from 'svelte';

    const trackId = '1443g2sOZtwR7NjDXlSsBv';
    const spotifyCodeUrl = `https://scannables.scdn.co/uri/plain/jpeg/ffffff/black/640/spotify:track:${trackId}`;

    onMount(() => {});
</script>

<svelte:head>
    <title>DSS Hitster</title>
</svelte:head>

<main>
    <!-- <img
        src={spotifyCodeUrl}
        alt="Spotify Code for the track"
        style="width: 320px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2); margin-top: 20px;"
    /> -->

    <Card />
</main>

<style>
    main {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100svh;
    }
</style>
