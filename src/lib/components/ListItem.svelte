<script>
    export let artist;
    export let title;
    export let year;
</script>

<section class="listItem">
    <p>{artist}</p>
    <p>{title}</p>
    <p>{year}</p>
</section>

<style>
    .listItem {
        display: grid;
        grid-template-columns: 1fr 1fr auto;
        gap: 0.5rem;
        padding: 0.5rem;
        border-bottom: 1px solid var(--color-black);
    }

    .listItem p {
        font-size: 0.75rem;
    }
</style>
