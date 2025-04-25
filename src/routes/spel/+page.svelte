<script>
    import { onMount } from 'svelte';
    import Card from '$lib/components/Card.svelte';

    let songs = [];
    let currentCard = 0;
    let amountOfCards = 0;
    let resetFlipTrigger = false;
    let dataLoaded = false;

    onMount(() => {
        const gameStarted = localStorage.getItem('gameStarted');
        if (!gameStarted || gameStarted !== 'true') {
            window.location.href = '/';
            return;
        }

        songs = JSON.parse(localStorage.getItem('songs') || '[]');
        const storedCard = parseInt(localStorage.getItem('currentCard'));
        currentCard = isNaN(storedCard) || storedCard < 0 ? 0 : storedCard;
        amountOfCards = songs.length;
        dataLoaded = true;
    });

    const triggerReset = () => {
        resetFlipTrigger = false;
        requestAnimationFrame(() => {
            resetFlipTrigger = true;
        });
    };

    const nextCard = () => {
        if (currentCard < amountOfCards - 1) {
            triggerReset();

            setTimeout(() => {
                currentCard++;
                localStorage.setItem('currentCard', currentCard);
            }, 250);
        }
    };

    const prevCard = () => {
        if (currentCard > 0) {
            triggerReset();

            setTimeout(() => {
                currentCard--;
                localStorage.setItem('currentCard', currentCard);
            }, 250);
        }
    };

    const endGame = () => {
        localStorage.setItem('gameStarted', 'false');
        localStorage.removeItem('songs');
        localStorage.removeItem('currentCard');
        window.location.href = '/';
    };
</script>

{#if dataLoaded}
    <div class="container--spel">
        <div class="action-wrapper">
            <button class="action" on:click={endGame}>beëindigen</button>
            <span class="action">{currentCard + 1} / {amountOfCards}</span>
        </div>

        <div class="card-wrapper">
            <Card
                artist={songs[currentCard]?.artist}
                title={songs[currentCard]?.title}
                year={songs[currentCard]?.year}
                link={songs[currentCard]?.link}
                option={songs[currentCard]?.option}
                resetFlip={resetFlipTrigger}
            />
        </div>

        <div class="action-wrapper">
            <button
                class="action"
                on:click={prevCard}
                disabled={currentCard === 0}>vorige</button
            >
            <button
                class="action"
                on:click={nextCard}
                disabled={currentCard === amountOfCards - 1}>volgende</button
            >
        </div>
    </div>
{/if}

<style>
    div.container--spel {
        display: grid;
        grid-template-rows: auto 1fr auto;
        width: 100%;
        padding-bottom: 2.75rem;
        user-select: none;
    }

    .action-wrapper {
        display: flex;
        justify-content: space-between;
        width: 100%;
    }

    button.action {
        color: var(--color-white);
        background-color: transparent;
        border: none;
        text-decoration: underline;
        text-underline-offset: 0.2rem;
        text-decoration-thickness: 1px;
    }
    span.action {
        color: var(--color-white);
        text-align: right;
    }

    .card-wrapper {
        justify-items: center;
        align-content: center;
    }
</style>
