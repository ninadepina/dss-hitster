<script>
    import { getSpotifyCode } from '$lib/utils/getSpotifyCode';
    export let artist;
    export let title;
    export let year;
    export let link;
    export let resetFlip = false;

    $: if (resetFlip) {
        isFlipped = false;
        showBack = false;
    }

    let isFlipped = false;
    let showBack = false;
    let cardBack;

    const trackId = getSpotifyCode(link);
    const spotifyUrlImg = `https://scannables.scdn.co/uri/plain/jpeg/ffffff/black/640/spotify:track:${trackId}`;

    const onTransitionEnd = () => {
        showBack = false;
        cardBack.removeEventListener('transitionend', onTransitionEnd);
    };

    const flipCard = () => {
        isFlipped = !isFlipped;

        if (isFlipped) {
            showBack = true;
        } else if (cardBack) {
            cardBack.addEventListener('transitionend', onTransitionEnd);
        }
    };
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
        <img class="card-image" src={spotifyUrlImg} alt="Spotify code" />
    </article>

    <article
        class="card-side card-side--back"
        class:show={showBack}
        bind:this={cardBack}
    >
        <p class="song-artist">{artist}</p>
        <p class="song-year">{year}</p>
        <p class="song-title">{title}</p>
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

    .card-side--back p {
        text-align: center;
    }
    .song-artist {
        font-weight: 500;
    }
    .song-year {
        font-size: var(--font-size-large, 1.5rem);
        font-weight: 700;
    }
    .song-title {
        font-style: italic;
    }

    .card-image {
        width: 100%;
    }
</style>
