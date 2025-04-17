<script>
    let isFlipped = false;
    let showBack = false;

    function flipCard() {
        isFlipped = !isFlipped;

        if (!isFlipped) {
            // Wait for transition to end before hiding the back side
            const onEnd = () => {
                showBack = false;
                cardBack.removeEventListener('transitionend', onEnd);
            };
            cardBack.addEventListener('transitionend', onEnd);
        } else {
            showBack = true;
        }
    }

    let cardBack;
</script>

<section
    class="card"
    class:rotate={isFlipped}
    on:click={flipCard}
    on:keydown={(e) => e.key === 'Enter' && flipCard()}
    role="button"
    tabindex="0"
>
    <article class="card-side card-side--front">
        <p>hi</p>
    </article>
    <article
        class="card-side card-side--back"
        class:show={showBack}
        bind:this={cardBack}
    >
        <p class="song-artist">Ariana Grande</p>
        <p class="song-year">2024</p>
        <p class="song-title">we can't be friends</p>
    </article>
</section>

<style>
    .card {
        position: relative;
        width: 20rem;
        height: 20rem;
        aspect-ratio: 1/1;
        perspective: 150rem;
        cursor: pointer;
    }

    .card-side {
        position: absolute;
        width: 100%;
        height: 100%;
        padding: 2rem;
        transition: 0.9s cubic-bezier(0.25, 0.8, 0.25, 1);
        backface-visibility: hidden;
    }
    .card-side--front {
        background-color: blue;
    }
    .card-side--back {
        transform: rotateY(180deg);
        visibility: hidden;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        background-color: green;
    }

    .card.rotate .card-side--front {
        transform: rotateY(-180deg);
    }
    .card.rotate .card-side--back {
        transform: rotateY(0deg);
    }
    .card-side--back.show {
        visibility: visible;
    }

    .song-artist {
        font-weight: 500;
    }
    .song-year {
        font-size: var(--font-size-large, 1.5rem);
        font-weight: 700;
    }
    .song-title {
        font-weight: 300;
        font-style: italic;
    }
</style>
