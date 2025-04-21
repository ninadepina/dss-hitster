<script>
    import ListItem from './ListItem.svelte';
    export let songs;
</script>

{#each songs as { artist, title, year }}
    <ListItem {artist} {title} {year} />
{/each}
