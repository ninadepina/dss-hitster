<script>
    import { songs } from '$lib/data/songs';
    import Card from '$lib/components/Card.svelte';

    const amountOfCards = songs.length;
</script>

<div class="container--spel">
    <div class="action-wrapper">
        <a href="/" class="action">beëindigen</a>
        <span class="action">1/{amountOfCards}</span>
    </div>

    <div class="card-wrapper">
        {#each songs as { artist, title, year, link }, index}
            <Card { artist } { title } { year } { link } />
        {/each}
    </div>

    <div class="action-wrapper">
        <a href="/" class="action">vorige</a>
        <a href="/" class="action">volgende</a>
    </div>
</div>

<style>
    div.container--spel {
        display: grid;
        grid-template-rows: auto 1fr auto;
        width: 100%;
        padding-bottom: 2.75rem;
    }

    .action-wrapper {
        display: flex;
        justify-content: space-between;
        width: 100%;
    }

    a.action {
        text-decoration: underline;
        text-underline-offset: 0.2rem;
        text-decoration-thickness: 1px;
    }
    span.action {
        text-align: right;
    }

    .card-wrapper {
        justify-items: center;
        align-content: center;
    }
</style>
