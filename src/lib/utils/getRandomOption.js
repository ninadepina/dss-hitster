export const getRandomOption = (options) => {
    return options[Math.floor(Math.random() * options.length)];
};