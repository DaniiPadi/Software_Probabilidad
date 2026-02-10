import React from 'react';
import { useMedian } from '../hooks/useMedian';

interface Props {
    data: number[];
}

const MedianView: React.FC<Props> = ({ data }) => {
    const median = useMedian(data);

    return (
        <div className="p-4 bg-green-50 border border-green-200 rounded-md">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Mediana</h3>
            <p className="text-gray-600 mb-2">Valor central ordenado</p>
            <div className="text-4xl font-bold text-green-600">
                {median}
            </div>
        </div>
    );
};

export default MedianView;
