import React from 'react';
import { useMean } from '../hooks/useMean';

interface Props {
    data: number[];
}

const MeanView: React.FC<Props> = ({ data }) => {
    const mean = useMean(data);

    return (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-md">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">Media Aritmética</h3>
            <p className="text-gray-600 mb-2">Promedio de los valores (Σx / n)</p>
            <div className="text-4xl font-bold text-blue-600">
                {mean.toFixed(2)}
            </div>
        </div>
    );
};

export default MeanView;
