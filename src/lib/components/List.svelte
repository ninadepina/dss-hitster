<script>
    import ListItem from './ListItem.svelte';
    export let songs;
</script>

<div class="listWrapper">
    <div class="listRow">
        <p class="cell listTitle">Artiest</p>
        <p class="cell listTitle">Titel</p>
        <p class="cell listTitle">Jaar</p>
    </div>

    {#each songs as { artist, title, year }}
        <ListItem {artist} {title} {year} />
    {/each}
</div>

<style>
    .listWrapper {
        display: grid;
        grid-template-columns: 1fr 1fr auto;
    }

    .listRow {
        display: contents;
    }

    .listTitle {
        font-size: 0.75rem;
        padding: 0.5rem;
    }
</style>
