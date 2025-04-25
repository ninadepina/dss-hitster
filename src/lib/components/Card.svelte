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

    $: trackId = getSpotifyCode(link);
    $: spotifyUrlImg = `https://scannables.scdn.co/uri/plain/jpeg/ffffff/black/640/spotify:track:${trackId}`;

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
        <div class="circle-stack">
            <div class="circle circle--pink size-1" />
            <div class="circle circle--blue size-2" />
            <div class="circle circle--yellow size-3" />
            <div class="circle circle--pink size-4" />
            <div class="circle circle--purple size-5" />
            <div class="circle circle--orange size-6" />
            <div class="circle circle--blue size-7" />
            <div class="circle circle--yellow size-8" />
        </div>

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
        margin-inline: auto;
        cursor: pointer;
    }

    .card-side {
        position: absolute;
        width: 100%;
        height: 100%;
        transition: 0.9s cubic-bezier(0.25, 0.8, 0.25, 1);
        backface-visibility: hidden;
    }
    .card-side--front {
        display: grid;
        grid-template-columns: 1fr;
        justify-items: center;
        align-items: center;
        padding: 1rem;
        background-color: var(--color-black);
    }
    .card-side--back {
        transform: rotateY(180deg);
        visibility: hidden;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        padding: 2rem;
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
        width: 100%;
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
        width: 85%;
        z-index: 1;
    }

    .card-image,
    .circle-stack {
        grid-row-start: 1;
        grid-column-start: 1;
    }

    .circle-stack {
        position: relative;
        width: 100%;
        padding-top: 100%;
    }

    .circle {
        position: absolute;
        border-radius: 50%;
        border: 3px solid var(--color-white);
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
    }
    .circle--yellow {
        border-color: #e2ef61;
    }
    .circle--orange {
        border-color: #f88d4f;
    }
    .circle--pink {
        border-color: #ec5a97;
    }
    .circle--purple {
        border-color: #863fa5;
    }
    .circle--blue {
        border-color: #4b90c7;
    }

    .size-1 {
        width: 100%;
        height: 100%;
    }
    .size-2 {
        width: 92.5%;
        height: 92.5%;
    }
    .size-3 {
        width: 85%;
        height: 85%;
    }
    .size-4 {
        width: 77.5%;
        height: 77.5%;
    }
    .size-5 {
        width: 70%;
        height: 70%;
    }
    .size-6 {
        width: 62.5%;
        height: 62.5%;
    }
    .size-7 {
        width: 55%;
        height: 55%;
    }
    .size-8 {
        width: 47.5%;
        height: 47.5%;
    }
</style>
