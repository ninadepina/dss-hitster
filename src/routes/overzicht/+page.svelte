<script>
    import List from '$lib/components/List.svelte';
    import { songs as allSongs } from '$lib/data/songs.js';

    let searchTerm = '';

    $: filteredSongs = allSongs.filter(({ artist, title, year }) =>
        [artist, title, year.toString()].some((field) =>
            field.toLowerCase().includes(searchTerm.toLowerCase())
        )
    );
</script>

<div class="container--overzicht">
    <h1>Overzicht van alle nummers</h1>

    <input
        type="text"
        bind:value={searchTerm}
        placeholder="Zoeken op artiest, titel of jaar..."
        class="searchbar"
    />

    <div class="hr" />

    <List songs={filteredSongs} />
</div>

<style>
    .container--overzicht {
        padding-top: 1.25rem;
    }

    .container--overzicht,
    .searchbar {
        width: 100%;
    }

    .searchbar {
        margin-block: 0.875rem;
        padding-block: 0.375rem;
        padding-inline: calc(0.5rem - 1px);
        font-size: 1rem;
        border: 1px solid var(--color-black);
    }
    .searchbar::placeholder {
        font-size: 0.75rem;
        font-weight: 300;
        font-style: italic;
        color: var(--color-black);
        opacity: 0.6;
    }

    .hr {
        margin-bottom: 0.75rem;
        border-bottom: 1px solid var(--color-black);
    }
</style>
