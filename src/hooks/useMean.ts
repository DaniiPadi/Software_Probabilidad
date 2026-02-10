import { useMemo } from 'react';

export const useMean = (numbers: number[]) => {
    return useMemo(() => {
        if (!numbers || numbers.length === 0) return 0;
        const sum = numbers.reduce((acc, curr) => acc + curr, 0);
        return sum / numbers.length;
    }, [numbers]);
};
