import { useMemo } from 'react';

export const useMode = (numbers: number[]) => {
    return useMemo(() => {
        if (!numbers || numbers.length === 0) return [];

        const frequency: Record<number, number> = {};
        let maxFreq = 0;

        // Iterate to find frequencies
        for (const num of numbers) {
            frequency[num] = (frequency[num] || 0) + 1;
            if (frequency[num] > maxFreq) {
                maxFreq = frequency[num];
            }
        }

        // Find all numbers with max frequency
        const mode = Object.keys(frequency)
            .map(Number)
            .filter((num) => frequency[num] === maxFreq);

        return maxFreq > 1 ? mode : [];
    }, [numbers]);
};
