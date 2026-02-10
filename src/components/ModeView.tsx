import React from 'react';
import { useMode } from '../hooks/useMode';

interface Props {
    data: number[];
}

const ModeView: React.FC<Props> = ({ data }) => {
    const mode = useMode(data);

    return (
        <div className="p-4 bg-purple-50 border border-purple-200 rounded-md">
            <h3 className="text-lg font-semibold text-purple-800 mb-2">Moda</h3>
            <p className="text-gray-600 mb-2">Valor(es) que más se repiten</p>
            <div className="text-4xl font-bold text-purple-600">
                {mode.length > 0 ? mode.join(', ') : 'Sin moda'}
            </div>
        </div>
    );
};

export default ModeView;
