import { useMemo } from 'react';

export const useStatistics = (numbers: number[]) => {
    const calculations = useMemo(() => {
        if (!numbers || numbers.length === 0) {
            return { mean: 0, median: 0, mode: [] };
        }

        // Validation: Ensure all elements are numbers
        const validNumbers = numbers.filter((n) => typeof n === 'number' && !isNaN(n));
        if (validNumbers.length === 0) return { mean: 0, median: 0, mode: [] };

        // 1. Mean (Media): Sum / Total
        const sum = validNumbers.reduce((acc, curr) => acc + curr, 0);
        const mean = sum / validNumbers.length;

        // 2. Median (Mediana): Manual Sort with for loop then middle value
        // User requested: "for que vaya itereandose para que vea el numero menor parairlo poniendo al inicio"
        const sorted = [...validNumbers];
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

        let median: number;
        const mid = Math.floor(sorted.length / 2);
        if (sorted.length % 2 === 0) {
            median = (sorted[mid - 1] + sorted[mid]) / 2;
        } else {
            median = sorted[mid];
        }

        // 3. Mode (Moda): Iterate to find most frequent
        const frequency: Record<number, number> = {};
        let maxFreq = 0;

        for (const num of validNumbers) {
            frequency[num] = (frequency[num] || 0) + 1;
            if (frequency[num] > maxFreq) {
                maxFreq = frequency[num];
            }
        }

        const mode = Object.keys(frequency)
            .map(Number)
            .filter((num) => frequency[num] === maxFreq);

        return { mean, median, mode: maxFreq > 1 ? mode : [] };
    }, [numbers]);

    return calculations;
};
