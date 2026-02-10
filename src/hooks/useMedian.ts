import { useMemo } from 'react';

export const useMedian = (numbers: number[]) => {
    return useMemo(() => {
        if (!numbers || numbers.length === 0) return 0;

        // Manual Sort with for loop as requested
        const sorted = [...numbers];
        for (let i = 0; i < sorted.length; i++) {
            let minIndex = i;
            for (let j = i + 1; j < sorted.length; j++) {
                if (sorted[j] < sorted[minIndex]) {
                    minIndex = j;
                }
            }
            if (minIndex !== i) {
                const temp = sorted[i];
                sorted[i] = sorted[minIndex];
                sorted[minIndex] = temp;
            }
        }

        const mid = Math.floor(sorted.length / 2);
        if (sorted.length % 2 === 0) {
            return (sorted[mid - 1] + sorted[mid]) / 2;
        } else {
            return sorted[mid];
        }
    }, [numbers]);
};
