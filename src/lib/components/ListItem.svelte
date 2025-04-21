<script>
    export let artist;
    export let title;
    export let year;
</script>

<div class="listRow">
    <p class="cell listItem ellipsis">{artist}</p>
    <p class="cell listItem ellipsis">{title}</p>
    <p class="cell listItem">{year}</p>
</div>

<style>
    .listRow {
        display: contents;
    }

    .listItem {
        padding: 0.5rem;
        font-size: 0.75rem;
        border-bottom: 1px solid #00000050;
    }
</style>
