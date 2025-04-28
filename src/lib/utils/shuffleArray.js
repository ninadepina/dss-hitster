export const shuffleArray = (array) => {
    const arr = [...array];
    let result = [];

    while (arr.length > 0) {
        let group = [];
        let groupOptionCounts = {};

        // find out which options are in this group
        const optionsInGroup = new Set(arr.map(song => song.option));

        for (let i = 0; i < 8 && arr.length > 0; i++) {
            const validIndexes = arr
                .map((song, index) => ({ song, index }))
                .filter(({ song }) => {
                    const count = groupOptionCounts[song.option] || 0;
                    return count < 2;
                });

            if (validIndexes.length === 0) {
                break; // no valid songs left for this group
            }

            // prioritize options that haven't appeared yet
            const missingOptions = [...optionsInGroup].filter(opt => !(opt in groupOptionCounts));
            const prioritizedIndexes = validIndexes.filter(({ song }) =>
                missingOptions.includes(song.option)
            );

            let pickFrom = prioritizedIndexes.length > 0 ? prioritizedIndexes : validIndexes;
            const randomPick = pickFrom[Math.floor(Math.random() * pickFrom.length)];
            const { song, index } = randomPick;

            group.push(song);
            groupOptionCounts[song.option] = (groupOptionCounts[song.option] || 0) + 1;
            arr.splice(index, 1);
        }

        result = result.concat(group);
    }

    return result;
};
