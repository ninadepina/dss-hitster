<script>
    import List from '$lib/components/List.svelte';
    import { songs } from '$lib/data/songs.js';
</script>

<div class="container--overzicht">
    <List {songs} />
</div>

<style>
    .container--overzicht {
        width: 100%;
    }
</style>
