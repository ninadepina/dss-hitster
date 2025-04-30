<script>
    import { onMount } from 'svelte';
    import { fade, fly } from 'svelte/transition';
    import Card from '$lib/components/Card.svelte';

    let songs = [];
    let currentCard = 0;
    let amountOfCards = 0;
    let resetFlipTrigger = false;
    let dataLoaded = false;
    let cardLocked = false;
    let cardFlipped = false;
    let images = [];
    const options = ['artiest', 'titel', 'decennium', 'jaartal-ongeveer', 'jaartal-exact'];

    onMount(() => {
        const gameStarted = localStorage.getItem('gameStarted');
        if (!gameStarted || gameStarted !== 'true') {
            window.location.href = '/';
            return;
        }

        // preload all images for each option
        options.forEach((option) => {
            const image = new Image();
            image.src = `/${option}.png`;
            images.push(image);
        });

        songs = JSON.parse(localStorage.getItem('songs') || '[]');
        const storedCard = parseInt(localStorage.getItem('currentCard'));
        currentCard = isNaN(storedCard) || storedCard < 0 ? 0 : storedCard;
        amountOfCards = songs.length;
        dataLoaded = true;

        const handleKeydown = (e) => {
            if (e.key === 'ArrowRight') {
                updateCard('next');
            } else if (e.key === 'ArrowLeft') {
                updateCard('prev');
            }
        };

        window.addEventListener('keydown', handleKeydown);

        return () => {
            window.removeEventListener('keydown', handleKeydown);
        };
    });

    const triggerReset = () => {
        resetFlipTrigger = false;
        requestAnimationFrame(() => {
            resetFlipTrigger = true;
        });
    };

    const updateCard = (direction) => {
        if (cardLocked) return;

        const isNext = direction === 'next';
        const isPrev = direction === 'prev';

        if (
            (isNext && currentCard < amountOfCards - 1) ||
            (isPrev && currentCard > 0)
        ) {
            cardLocked = true;
            triggerReset();
            cardFlipped = false;

            setTimeout(() => {
                currentCard += isNext ? 1 : -1;
                localStorage.setItem('currentCard', currentCard);
                cardLocked = false;
            }, 250);
        }
    };

    const endGame = () => {
        localStorage.setItem('gameStarted', 'false');
        ['songs', 'currentCard'].forEach((key) => localStorage.removeItem(key));
        window.location.href = '/';
    };
</script>

{#if dataLoaded}
    <div class="container--spel">
        {#if cardFlipped}
            <div
                class={`name-wrapper name-wrapper--${songs[currentCard].option}`}
                in:fly={{ y: -100, duration: 400 }}
                out:fly={{ y: -100, duration: 400 }}
            >
                <p>{songs[currentCard].person}</p>
            </div>
        {/if}

        <div class="action-wrapper action-wrapper--top">
            <button class="action action--close" on:click={endGame}>
                <span /><span />
            </button>
            <span class="action">{currentCard + 1} / {amountOfCards}</span>
        </div>

        <div class="card-wrapper">
            {#key songs[currentCard].option}
                <img
                    class="img--option"
                    src={`/${songs[currentCard].option}.png`}
                    alt={songs[currentCard].option}
                    in:fade={{ duration: 300 }}
                />
            {/key}
            <Card
                {...songs[currentCard]}
                resetFlip={resetFlipTrigger}
                on:flip={(e) => (cardFlipped = e.detail.flipped)}
            />
            {#key songs[currentCard].option}
                <img
                    class="img--option"
                    src={`/${songs[currentCard].option}.png`}
                    alt={songs[currentCard].option}
                    in:fade={{ duration: 300 }}
                />
            {/key}
        </div>

        <div class="action-wrapper action-wrapper--bottom">
            <button
                class="action action--chevron action--prev"
                on:click={() => updateCard('prev')}
                disabled={currentCard === 0}
            >
                <span class="chevron chevron--left" />
            </button>
            <button
                class="action action--chevron action--next"
                on:click={() => updateCard('next')}
                disabled={currentCard === amountOfCards - 1}
            >
                <span class="chevron chevron--right" />
            </button>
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

    .card-wrapper {
        width: 100%;
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        gap: 15vw;
    }

    .action-wrapper {
        display: flex;
        width: 100%;
    }
    .action-wrapper--top {
        justify-content: space-between;
    }
    .action-wrapper--bottom {
        justify-content: center;
        gap: 1rem;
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

    .action--close {
        position: relative;
        width: 2rem;
        height: 2rem;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        overflow: visible;
        margin-left: 0.5rem;
        opacity: 0.3;
        transition: opacity 0.3s ease-in-out;
    }
    .action--close::before {
        content: '';
        position: absolute;
        top: -1rem;
        left: -1rem;
        right: -1rem;
        bottom: -1rem;
    }
    .action--close:hover {
        opacity: 1;
    }

    .action--close > span {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 1rem;
        height: 2px;
        background-color: var(--color-white);
        transform: translate(-50%, -50%);
    }
    .action--close > span:first-of-type {
        transform: translate(-50%, -50%) rotate(45deg);
    }
    .action--close > span:last-of-type {
        transform: translate(-50%, -50%) rotate(-45deg);
    }

    .action--chevron {
        position: relative;
        width: 2rem;
        height: 2rem;
        opacity: 0.3;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: opacity 0.3s ease-in-out;
        overflow: visible;
    }
    .action--chevron::before {
        content: '';
        position: absolute;
        top: -0.6rem;
        left: -0.6rem;
        right: -0.6rem;
        bottom: -0.6rem;
    }

    .action--chevron:disabled {
        opacity: 0.1;
        pointer-events: none;
    }
    .action--chevron:hover {
        opacity: 1;
    }

    .chevron {
        display: block;
        width: 0.6rem;
        height: 0.6rem;
        border-right: 2px solid var(--color-white);
        border-bottom: 2px solid var(--color-white);
    }

    .chevron--left {
        transform: rotate(135deg);
    }
    .chevron--right {
        transform: rotate(-45deg);
    }

    .img--option {
        width: 10rem;
        height: auto;
    }
    @media (max-width: 1159px) {
        .img--option {
            display: none;
        }
    }

    .name-wrapper {
        position: absolute;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
        padding: 1rem 4rem;
        clip-path: polygon(0% 0%, 100% 0%, 80% 100%, 20% 100%);
    }

    .name-wrapper--titel {
        background-color: var(--bg-titel);
    }
    .name-wrapper--artiest {
        background-color: var(--bg-artiest);
    }
    .name-wrapper--decennium {
        background-color: var(--bg-decennium);
    }
    .name-wrapper--jaartal-exact {
        background-color: var(--bg-jaartal-exact);
    }
    .name-wrapper--jaartal-ongeveer {
        background-color: var(--bg-jaartal-ongeveer);
    }
</style>
