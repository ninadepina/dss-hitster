// gets Spotify code from Spotify URL
export const getSpotifyCode = (url) => {
    const match = url.match(/spotify\.com\/track\/([a-zA-Z0-9]+)/);
    return match ? match[1] : null;
};