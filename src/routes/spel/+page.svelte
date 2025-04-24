<script>
    import { songs as songArray } from '$lib/data/songs';
    import Card from '$lib/components/Card.svelte';

    const songs = songArray.filter((song) =>
        Object.values(song).every((value) => value !== '')
    );

    let currentCard = 0;
    const amountOfCards = songs.length;
    let resetFlipTrigger = false;

    const triggerReset = () => {
        resetFlipTrigger = false;
        requestAnimationFrame(() => {
            resetFlipTrigger = true;
        });
    };

    const nextCard = () => {
        if (currentCard < amountOfCards - 1) {
            currentCard++;
            triggerReset();
        }
    };

    const prevCard = () => {
        if (currentCard > 0) {
            currentCard--;
            triggerReset();
        }
    };
</script>

<div class="container--spel">
    <div class="action-wrapper">
        <a href="/" class="action">beëindigen</a>
        <span class="action">{currentCard + 1} / {amountOfCards}</span>
    </div>

    <div class="card-wrapper">
        <Card
            artist={songs[currentCard].artist}
            title={songs[currentCard].title}
            year={songs[currentCard].year}
            link={songs[currentCard].link}
            resetFlip={resetFlipTrigger}
        />
    </div>

    <div class="action-wrapper">
        <button class="action" on:click={prevCard} disabled={currentCard === 0}
            >vorige</button
        >
        <button
            class="action"
            on:click={nextCard}
            disabled={currentCard === amountOfCards - 1}>volgende</button
        >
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

    a.action,
    button.action {
        background-color: transparent;
        border: none;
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
