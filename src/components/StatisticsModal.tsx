import { useState } from 'react';
import MeanView from './MeanView';
import MedianView from './MedianView';
import ModeView from './ModeView';

const StatisticsModal = () => {
    const [inputValue, setInputValue] = useState('');
    const [activeTab, setActiveTab] = useState<'media' | 'mediana' | 'moda'>('media');
    const [data, setData] = useState<number[]>([]);
    const [calculated, setCalculated] = useState(false);

    const handleCalculate = () => {
        const numbers = inputValue
            .split(/[\s,]+/)
            .map((n) => parseFloat(n))
            .filter((n) => !isNaN(n));
        setData(numbers);
        setCalculated(true);
    };

    return (
        <div className="w-full max-w-5xl mx-auto p-6 bg-white min-h-[600px] rounded-2xl shadow-sm border border-gray-100">
            {/* Header Section */}
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Estadísticas</h1>
                    <p className="text-slate-500 mt-1">Gestiona y visualiza los cálculos estadísticos de tus datos.</p>
                </div>

                {/* Input Area modeled as a 'New' action or simple control */}
                <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <input
                        type="text"
                        placeholder="Ej: 10, 20, 5, 40"
                        className="bg-transparent border-none focus:ring-0 text-slate-700 placeholder-slate-400 w-64 pt-2 font-medium outline-none"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                    />
                    <button
                        onClick={handleCalculate}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-lg font-semibold shadow-sm transition-colors cursor-pointer flex items-center gap-2"
                    >
                        <span>Calcular</span>
                    </button>
                </div>
            </div>

            {/* Navigation Tabs (Pill Style) */}
            <div className="flex items-center gap-2 mb-6">
                <div className="bg-slate-100 p-1 rounded-lg inline-flex">
                    <button
                        onClick={() => setActiveTab('media')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${activeTab === 'media'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        Media
                    </button>
                    <button
                        onClick={() => setActiveTab('mediana')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${activeTab === 'mediana'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        Mediana
                    </button>
                    <button
                        onClick={() => setActiveTab('moda')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer ${activeTab === 'moda'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        Moda
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-50/50 to-transparent pointer-events-none rounded-2xl" />

                <div className="min-h-[300px] border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center bg-slate-50/30 p-8">
                    {!calculated ? (
                        <div className="text-center text-slate-400">
                            <svg className="w-16 h-16 mx-auto mb-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                            <p>Ingresa números arriba y calcula para ver los resultados.</p>
                        </div>
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300">
                            {activeTab === 'media' && <MeanView data={data} />}
                            {activeTab === 'mediana' && <MedianView data={data} />}
                            {activeTab === 'moda' && <ModeView data={data} />}

                            <div className="mt-8 pt-6 border-t border-slate-200 w-full text-center">
                                <p className="text-xs text-slate-400 font-mono tracking-wider uppercase">Datos del Conjunto</p>
                                <p className="text-sm text-slate-600 mt-1 font-medium">{data.length > 0 ? data.join(', ') : 'Sin datos'}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StatisticsModal;
