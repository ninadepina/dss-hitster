export const shuffleArray = (array) => {
    let arr = [...array];
    let lastOption = null;
    let optionCounts = {};

    const getValidIndex = () => {
        const validIndexes = arr.filter((song, index) => {
            return song.option !== lastOption && (optionCounts[song.option] < 2);
        });

        if (validIndexes.length === 0) return null;

        return validIndexes[Math.floor(Math.random() * validIndexes.length)];
    };

    for (let i = 0; i < arr.length; i++) {
        const validIndex = getValidIndex();
        if (validIndex === null) break;

        const song = arr[validIndex];
        lastOption = song.option;

        optionCounts[song.option] = (optionCounts[song.option] || 0) + 1;

        [arr[i], arr[validIndex]] = [arr[validIndex], arr[i]];
    }
    return arr;
};
