<script>
    import { browser } from '$app/environment';
    import { songs as songArray } from '$lib/data/songs';
    import { options } from '$lib/data/options';
    import { shuffleArray } from '$lib/utils/shuffleArray';
    import { getRandomOption } from '$lib/utils/getRandomOption';

    let resumeAvailable = false;

    if (browser) {
        resumeAvailable = !!localStorage.getItem('songs');
    }

    const songs = songArray.filter((song) =>
        Object.values(song).every((value) => value !== '')
    );

    const startGame = () => {
        const randomizedSongs = songs.map((song) => ({
            ...song,
            option: getRandomOption(options)
        }));

        const shuffledSongs = shuffleArray(randomizedSongs);
        localStorage.setItem('songs', JSON.stringify(shuffledSongs));
        localStorage.setItem('gameStarted', 'true');
        localStorage.setItem('currentCard', '0');

        window.location.href = '/spel';
    };

    const resumeGame = () => {
        localStorage.setItem('gameStarted', 'true');
        window.location.href = '/spel';
    };
</script>

<div class="container--home">
    <div class="blur">
        <img src="/logo.png" alt="Hitster DSS Vrouwenselectie" />
    </div>
    <!-- prettier-ignore -->
    <svg class="img--speaker" fill="none" viewBox="0 0 1280 1280"><path d="M1280 640c0 353.462-286.538 640-640 640S0 993.462 0 640 286.538 0 640 0s640 286.538 640 640Z" fill="url(#a)"/><path d="M1255 640c0 339.655-275.345 615-615 615S25 979.655 25 640 300.345 25 640 25s615 275.345 615 615Z" fill="url(#b)"/><path d="M1180 640c0 298.234-241.766 540-540 540-298.234 0-540-241.766-540-540 0-298.234 241.766-540 540-540 298.234 0 540 241.766 540 540Z" fill="url(#c)"/><path d="M1140 640c0 276.142-223.858 500-500 500S140 916.142 140 640s223.858-500 500-500 500 223.858 500 500Z" fill="#32353A"/><path d="M1126 640c0-268.41-217.59-486-486-486-268.41 0-486 217.59-486 486 0 268.41 217.59 486 486 486v14c-276.142 0-500-223.858-500-500s223.858-500 500-500 500 223.858 500 500-223.858 500-500 500v-14c268.41 0 486-217.59 486-486Z" fill="#565657"/><path d="M1047 640c0 224.78-182.22 407-407 407S233 864.78 233 640s182.22-407 407-407 407 182.22 407 407Z" fill="url(#d)"/><path d="M1033 640c0-217.048-175.952-393-393-393S247 422.952 247 640s175.952 393 393 393v14c-224.78 0-407-182.22-407-407s182.22-407 407-407 407 182.22 407 407-182.22 407-407 407v-14c217.048 0 393-175.952 393-393Z" fill="#272A2F"/><path d="M795 640c0 85.604-69.396 155-155 155s-155-69.396-155-155 69.396-155 155-155 155 69.396 155 155Z" fill="url(#e)"/><path d="M773 640c0 73.454-59.546 133-133 133-73.454 0-133-59.546-133-133 0-73.454 59.546-133 133-133 73.454 0 133 59.546 133 133Z" fill="url(#f)"/><path d="M767 640c0-70.14-56.86-127-127-127s-127 56.86-127 127 56.86 127 127 127v6c-73.454 0-133-59.546-133-133 0-73.454 59.546-133 133-133 73.454 0 133 59.546 133 133 0 73.454-59.546 133-133 133v-6c70.14 0 127-56.86 127-127Z" fill="#3B3E41"/><path d="M1089 1043c0 17.67-14.33 32-32 32s-32-14.33-32-32 14.33-32 32-32 32 14.33 32 32Z" fill="url(#g)"/><path d="M1089 1043c0-17.67-14.33-32-32-32s-32 14.33-32 32 14.33 32 32 32 32-14.33 32-32Zm3 0c0 19.33-15.67 35-35 35s-35-15.67-35-35 15.67-35 35-35 35 15.67 35 35Z" fill="#AAA9AC"/><path d="M1081 1043c0 13.25-10.75 24-24 24s-24-10.75-24-24 10.75-24 24-24 24 10.75 24 24Z" fill="url(#h)"/><path d="m1045 1037 12-7 12 7v12l-12 7-12-7v-12Z" fill="url(#i)"/><path d="M1089 236c0 17.673-14.33 32-32 32s-32-14.327-32-32c0-17.673 14.33-32 32-32s32 14.327 32 32Z" fill="url(#j)"/><path d="M1089 236c0-17.673-14.33-32-32-32s-32 14.327-32 32c0 17.673 14.33 32 32 32s32-14.327 32-32Zm3 0c0 19.33-15.67 35-35 35s-35-15.67-35-35 15.67-35 35-35 35 15.67 35 35Z" fill="#AAA9AC"/><path d="M1081 236c0 13.255-10.75 24-24 24s-24-10.745-24-24 10.75-24 24-24 24 10.745 24 24Z" fill="url(#k)"/><path d="m1045 230 12-7 12 7v12l-12 7-12-7v-12Z" fill="url(#l)"/><path d="M255 1043c0 17.67-14.327 32-32 32-17.673 0-32-14.33-32-32s14.327-32 32-32c17.673 0 32 14.33 32 32Z" fill="url(#m)"/><path d="M255 1043c0-17.67-14.327-32-32-32-17.673 0-32 14.33-32 32s14.327 32 32 32c17.673 0 32-14.33 32-32Zm3 0c0 19.33-15.67 35-35 35s-35-15.67-35-35 15.67-35 35-35 35 15.67 35 35Z" fill="#AAA9AC"/><path d="M247 1043c0 13.25-10.745 24-24 24s-24-10.75-24-24 10.745-24 24-24 24 10.75 24 24Z" fill="url(#n)"/><path d="m211 1037 12-7 12 7v12l-12 7-12-7v-12Z" fill="url(#o)"/><path d="M255 236c0 17.673-14.327 32-32 32-17.673 0-32-14.327-32-32 0-17.673 14.327-32 32-32 17.673 0 32 14.327 32 32Z" fill="url(#p)"/><path d="M255 236c0-17.673-14.327-32-32-32-17.673 0-32 14.327-32 32 0 17.673 14.327 32 32 32 17.673 0 32-14.327 32-32Zm3 0c0 19.33-15.67 35-35 35s-35-15.67-35-35 15.67-35 35-35 35 15.67 35 35Z" fill="#AAA9AC"/><path d="M247 236c0 13.255-10.745 24-24 24s-24-10.745-24-24 10.745-24 24-24 24 10.745 24 24Z" fill="url(#q)"/><path d="m211 230 12-7 12 7v12l-12 7-12-7v-12Z" fill="url(#r)"/><defs><linearGradient id="a" x1="1280" y1="640" x2="0" y2="640" gradientUnits="userSpaceOnUse"><stop stop-color="#CBCBCD"/><stop offset=".264" stop-color="#8F8D90"/><stop offset=".462" stop-color="#7D7B7E"/><stop offset=".692" stop-color="#908F93"/><stop offset="1" stop-color="#B4B5B9"/></linearGradient><linearGradient id="c" x1="100" y1="640" x2="1194.5" y2="640" gradientUnits="userSpaceOnUse"><stop stop-color="#838386"/><stop offset="1" stop-color="#9E9DA0"/></linearGradient><linearGradient id="d" x1="910" y1="329.118" x2="362.762" y2="932.19" gradientUnits="userSpaceOnUse"><stop stop-color="#565B5E"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="e" x1="795" y1="640" x2="485" y2="640" gradientUnits="userSpaceOnUse"><stop stop-color="#575658"/><stop offset="1" stop-color="#484848"/></linearGradient><linearGradient id="g" x1="1057" y1="1011" x2="1057" y2="1075" gradientUnits="userSpaceOnUse"><stop stop-color="#272A2F"/><stop offset="1" stop-color="#5B5853"/></linearGradient><linearGradient id="h" x1="1057" y1="1019" x2="1057" y2="1067" gradientUnits="userSpaceOnUse"><stop stop-color="#B3B2B6"/><stop offset="1" stop-color="#6D6C6E"/></linearGradient><linearGradient id="i" x1="1057" y1="1031" x2="1057" y2="1055" gradientUnits="userSpaceOnUse"><stop stop-color="#39393D"/><stop offset="1" stop-color="#49484A"/></linearGradient><linearGradient id="j" x1="1057" y1="204" x2="1057" y2="268" gradientUnits="userSpaceOnUse"><stop stop-color="#272A2F"/><stop offset="1" stop-color="#5B5853"/></linearGradient><linearGradient id="k" x1="1057" y1="212" x2="1057" y2="260" gradientUnits="userSpaceOnUse"><stop stop-color="#B3B2B6"/><stop offset="1" stop-color="#6D6C6E"/></linearGradient><linearGradient id="l" x1="1057" y1="224" x2="1057" y2="248" gradientUnits="userSpaceOnUse"><stop stop-color="#39393D"/><stop offset="1" stop-color="#49484A"/></linearGradient><linearGradient id="m" x1="223" y1="1011" x2="223" y2="1075" gradientUnits="userSpaceOnUse"><stop stop-color="#272A2F"/><stop offset="1" stop-color="#5B5853"/></linearGradient><linearGradient id="n" x1="223" y1="1019" x2="223" y2="1067" gradientUnits="userSpaceOnUse"><stop stop-color="#B3B2B6"/><stop offset="1" stop-color="#6D6C6E"/></linearGradient><linearGradient id="o" x1="223" y1="1031" x2="223" y2="1055" gradientUnits="userSpaceOnUse"><stop stop-color="#39393D"/><stop offset="1" stop-color="#49484A"/></linearGradient><linearGradient id="p" x1="223" y1="204" x2="223" y2="268" gradientUnits="userSpaceOnUse"><stop stop-color="#272A2F"/><stop offset="1" stop-color="#5B5853"/></linearGradient><linearGradient id="q" x1="223" y1="212" x2="223" y2="260" gradientUnits="userSpaceOnUse"><stop stop-color="#B3B2B6"/><stop offset="1" stop-color="#6D6C6E"/></linearGradient><linearGradient id="r" x1="223" y1="224" x2="223" y2="248" gradientUnits="userSpaceOnUse"><stop stop-color="#39393D"/><stop offset="1" stop-color="#49484A"/></linearGradient><radialGradient id="b" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="rotate(-53.679 1095.495 59.725) scale(960.644)"><stop stop-color="#FBFBFC"/><stop offset="1" stop-color="#64696D"/></radialGradient><radialGradient id="f" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="rotate(46.39 -356.697 914.533) scale(262.414)"><stop stop-color="#737479"/><stop offset=".324" stop-color="#737479"/><stop offset="1" stop-color="#2D2D30"/></radialGradient></defs></svg>

    <div class="button-container">
        {#if resumeAvailable}
            <button on:click={resumeGame}>Spel hervatten</button>
        {/if}
        <button on:click={startGame}>Spel starten</button>
    </div>
</div>

<style>
    .container--home {
        max-width: 24rem;
        height: 100%;
        display: grid;
        grid-template-rows: 1fr 1fr auto;
        justify-items: center;
        align-self: center;
        user-select: none;
    }

    .container--home img {
        width: 100%;
        height: auto;
    }
    .img--speaker {
        margin-top: -10rem;
    }

    .blur {
        align-self: flex-end;
        padding-bottom: 3rem;
        background: #05161c;
        background: linear-gradient(
            180deg,
            rgba(5, 22, 28, 1) 0%,
            rgba(5, 22, 28, 1) 69%,
            rgba(5, 22, 28, 0) 100%
        );
        z-index: 2;
    }

    .button-container {
        display: flex;
        gap: 1rem;
    }

    .container--home button {
        width: 100%;
        height: fit-content;
        padding: 0.5rem 2rem;
        font-weight: 500;
        text-align: center;
        text-transform: uppercase;
        background-color: var(--color-white);
        border: none;
        border-radius: 0.9375rem;
    }
    @media (min-width: 400px) {
        .button-container {
            margin-block: 3rem;
        }
    }
    @media (max-width: 370px) {
        .button-container {
            flex-direction: column;
        }
    }
</style>
