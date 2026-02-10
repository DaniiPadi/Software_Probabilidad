import { useState } from 'react';

type Matrix = number[][];
type Operation = 'sum' | 'subtract' | 'multiply' | 'scalar';

const MatrixCalculator = () => {
    const [rowsA, setRowsA] = useState(2);
    const [colsA, setColsA] = useState(2);
    const [rowsB, setRowsB] = useState(2);
    const [colsB, setColsB] = useState(2);
    const [scalar, setScalar] = useState(1);
    const [operation, setOperation] = useState<Operation>('sum');
    const [matrixA, setMatrixA] = useState<Matrix>([[0, 0], [0, 0]]);
    const [matrixB, setMatrixB] = useState<Matrix>([[0, 0], [0, 0]]);
    const [result, setResult] = useState<Matrix | null>(null);
    const [procedure, setProcedure] = useState<string[]>([]);
    const [error, setError] = useState<string | null>(null);

    const createEmptyMatrix = (rows: number, cols: number, prev: Matrix) => {
        return Array(rows).fill(0).map((_, r) =>
            Array(cols).fill(0).map((_, c) => prev[r]?.[c] ?? 0)
        );
    };

    const handleRowsAChange = (val: number) => {
        const newRows = Math.min(5, Math.max(1, val));
        setRowsA(newRows);
        setMatrixA(prev => createEmptyMatrix(newRows, colsA, prev));
        setResult(null);
    };

    const handleColsAChange = (val: number) => {
        const newCols = Math.min(5, Math.max(1, val));
        setColsA(newCols);
        setMatrixA(prev => createEmptyMatrix(rowsA, newCols, prev));
        setResult(null);
    };

    const handleRowsBChange = (val: number) => {
        const newRows = Math.min(5, Math.max(1, val));
        setRowsB(newRows);
        setMatrixB(prev => createEmptyMatrix(newRows, colsB, prev));
        setResult(null);
    };

    const handleColsBChange = (val: number) => {
        const newCols = Math.min(5, Math.max(1, val));
        setColsB(newCols);
        setMatrixB(prev => createEmptyMatrix(rowsB, newCols, prev));
        setResult(null);
    };

    const handleCellChange = (matrix: 'A' | 'B', row: number, col: number, value: string) => {
        const numValue = value === '' ? 0 : parseFloat(value);
        if (matrix === 'A') {
            setMatrixA(prev => {
                const newMatrix = prev.map(r => [...r]);
                newMatrix[row][col] = numValue;
                return newMatrix;
            });
        } else {
            setMatrixB(prev => {
                const newMatrix = prev.map(r => [...r]);
                newMatrix[row][col] = numValue;
                return newMatrix;
            });
        }
        setResult(null);
    };

    const validate = () => {
        setError(null);
        if (operation === 'sum' || operation === 'subtract') {
            if (rowsA !== rowsB || colsA !== colsB) {
                setError(`Para sumar o restar, las matrices deben tener las mismas dimensiones. A es ${rowsA}x${colsA} y B es ${rowsB}x${colsB}.`);
                return false;
            }
        }
        if (operation === 'multiply') {
            if (colsA !== rowsB) {
                setError(`Para multiplicar, las columnas de A (${colsA}) deben ser iguales a las filas de B (${rowsB}).`);
                return false;
            }
        }
        return true;
    };

    const calculate = () => {
        if (!validate()) return;

        let res: Matrix = [];
        const proc: string[] = [];

        if (operation === 'sum') {
            res = matrixA.map((row, i) => row.map((val, j) => {
                const step = `C[${i + 1}][${j + 1}] = A[${i + 1}][${j + 1}] + B[${i + 1}][${j + 1}] = ${val} + ${matrixB[i][j]} = ${val + matrixB[i][j]}`;
                proc.push(step);
                return val + matrixB[i][j];
            }));
        } else if (operation === 'subtract') {
            res = matrixA.map((row, i) => row.map((val, j) => {
                const step = `C[${i + 1}][${j + 1}] = A[${i + 1}][${j + 1}] - B[${i + 1}][${j + 1}] = ${val} - ${matrixB[i][j]} = ${val - matrixB[i][j]}`;
                proc.push(step);
                return val - matrixB[i][j];
            }));
        } else if (operation === 'scalar') {
            res = matrixA.map((row, i) => row.map((val, j) => {
                const step = `C[${i + 1}][${j + 1}] = ${scalar} * A[${i + 1}][${j + 1}] = ${scalar} * ${val} = ${scalar * val}`;
                proc.push(step);
                return scalar * val;
            }));
        } else if (operation === 'multiply') {
            res = Array(rowsA).fill(0).map(() => Array(colsB).fill(0));
            for (let i = 0; i < rowsA; i++) {
                for (let j = 0; j < colsB; j++) {
                    let sum = 0;
                    let stepsText = `C[${i + 1}][${j + 1}] = `;
                    for (let k = 0; k < colsA; k++) {
                        sum += matrixA[i][k] * matrixB[k][j];
                        stepsText += `(A[${i + 1}][${k + 1}] * B[${k + 1}][${j + 1}])`;
                        if (k < colsA - 1) stepsText += ' + ';
                    }
                    stepsText += ` = `;
                    for (let k = 0; k < colsA; k++) {
                        stepsText += `(${matrixA[i][k]} * ${matrixB[k][j]})`;
                        if (k < colsA - 1) stepsText += ' + ';
                    }
                    stepsText += ` = ${sum}`;
                    proc.push(stepsText);
                    res[i][j] = sum;
                }
            }
        }

        setResult(res);
        setProcedure(proc);
    };

    const renderMatrix = (matrix: Matrix, title: string, matrixLabel: 'A' | 'B' | 'R', editable: boolean = true) => (
        <div className="flex flex-col items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
            <h3 className="text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">{title} <span className="text-xs font-normal text-slate-400">({matrix.length}x{matrix[0]?.length})</span></h3>
            <div
                className="grid gap-2"
                style={{ gridTemplateColumns: `repeat(${matrix[0]?.length}, minmax(40px, 1fr))` }}
            >
                {matrix.map((row, i) => row.map((val, j) => (
                    <input
                        key={`${matrixLabel}-${i}-${j}`}
                        type="number"
                        disabled={!editable}
                        className={`w-14 h-10 text-center border rounded-lg transition-all focus:ring-2 focus:ring-blue-500 outline-none ${editable ? 'bg-slate-50 border-slate-200' : 'bg-blue-50 border-blue-100 font-semibold text-blue-700'
                            }`}
                        value={editable ? val : val.toFixed(2).replace(/\.00$/, '')}
                        onChange={(e) => editable && handleCellChange(matrixLabel as 'A' | 'B', i, j, e.target.value)}
                    />
                )))}
            </div>
        </div>
    );

    return (
        <div className="w-full max-w-5xl mx-auto p-6 bg-white min-h-[600px] rounded-2xl shadow-sm border border-gray-100">
            <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Calculadora de Matrices</h1>
                    <p className="text-slate-500 mt-1">Realiza operaciones de suma, resta, multiplicación y escalar.</p>
                </div>

                <div className="flex flex-wrap gap-2 bg-slate-100 p-1 rounded-xl">
                    {(['sum', 'subtract', 'multiply', 'scalar'] as Operation[]).map((op) => (
                        <button
                            key={op}
                            onClick={() => { setOperation(op); setResult(null); }}
                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all uppercase ${operation === op ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            {op === 'sum' ? 'Suma' : op === 'subtract' ? 'Resta' : op === 'multiply' ? 'Multiplicación' : 'Escalar'}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {/* Control A */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <p className="text-xs font-bold text-slate-400 mb-3 uppercase">Matriz A</p>
                    <div className="flex gap-4 mb-4">
                        <div>
                            <label className="text-[10px] text-slate-500 block">Filas</label>
                            <input
                                type="number" min="1" max="5"
                                value={rowsA}
                                onChange={(e) => handleRowsAChange(parseInt(e.target.value) || 1)}
                                className="w-full bg-white border border-slate-200 rounded p-1 text-sm outline-none"
                            />
                        </div>
                        <div>
                            <label className="text-[10px] text-slate-500 block">Columnas</label>
                            <input
                                type="number" min="1" max="5"
                                value={colsA}
                                onChange={(e) => handleColsAChange(parseInt(e.target.value) || 1)}
                                className="w-full bg-white border border-slate-200 rounded p-1 text-sm outline-none"
                            />
                        </div>
                    </div>
                    {renderMatrix(matrixA, "Matriz A", "A")}
                </div>

                {/* Control Operator */}
                <div className="flex flex-col items-center justify-center gap-4">
                    <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg shadow-blue-200">
                        {operation === 'sum' ? '+' : operation === 'subtract' ? '-' : operation === 'multiply' ? '×' : '*'}
                    </div>

                    {operation === 'scalar' && (
                        <div className="w-full max-w-[150px] bg-white border border-slate-200 p-3 rounded-xl shadow-sm text-center">
                            <label className="text-xs font-bold text-slate-500 block mb-2 capitalize">Escalar (k)</label>
                            <input
                                type="number"
                                value={scalar}
                                onChange={(e) => { setScalar(parseFloat(e.target.value) || 0); setResult(null); }}
                                className="w-full text-center text-xl font-bold text-blue-600 border-none focus:ring-0 outline-none"
                            />
                        </div>
                    )}

                    <button
                        onClick={calculate}
                        className="bg-slate-800 hover:bg-slate-900 text-white px-8 py-3 rounded-xl font-bold shadow-md transition-all transform hover:-translate-y-1 active:translate-y-0"
                    >
                        Calcular
                    </button>
                </div>

                {/* Control B */}
                <div className={`bg-slate-50 p-4 rounded-xl border border-slate-200 ${operation === 'scalar' ? 'opacity-30 pointer-events-none' : ''}`}>
                    <p className="text-xs font-bold text-slate-400 mb-3 uppercase">Matriz B</p>
                    <div className="flex gap-4 mb-4">
                        <div>
                            <label className="text-[10px] text-slate-500 block">Filas</label>
                            <input
                                type="number" min="1" max="5"
                                value={rowsB}
                                onChange={(e) => handleRowsBChange(parseInt(e.target.value) || 1)}
                                className="w-full bg-white border border-slate-200 rounded p-1 text-sm outline-none"
                            />
                        </div>
                        <div>
                            <label className="text-[10px] text-slate-500 block">Columnas</label>
                            <input
                                type="number" min="1" max="5"
                                value={colsB}
                                onChange={(e) => handleColsBChange(parseInt(e.target.value) || 1)}
                                className="w-full bg-white border border-slate-200 rounded p-1 text-sm outline-none"
                            />
                        </div>
                    </div>
                    {renderMatrix(matrixB, "Matriz B", "B")}
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="mb-8 p-4 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl text-sm flex items-center gap-3 animate-pulse">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <p className="font-semibold">{error}</p>
                </div>
            )}

            {/* Result Section */}
            {result && !error && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-5 duration-500">
                    <div className="lg:col-span-5 flex flex-col items-center">
                        <div className="w-full">
                            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                                <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-sm">=</span>
                                Resultado
                            </h2>
                            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-3xl border border-blue-100 flex justify-center items-center shadow-inner">
                                {renderMatrix(result, "Resultado", "R", false)}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <span className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center text-sm">Pr</span>
                            Procedimiento Paso a Paso
                        </h2>
                        <div className="bg-slate-900 rounded-2xl p-6 h-[400px] overflow-y-auto font-mono text-sm text-slate-300 shadow-xl border border-slate-800">
                            <div className="space-y-3">
                                <p className="text-blue-400 font-bold border-b border-slate-800 pb-2 mb-4">// Iniciando cálculo de {operation}</p>
                                {procedure.map((step, idx) => (
                                    <div key={idx} className="group flex gap-3 hover:bg-slate-800/50 p-2 rounded transition-colors">
                                        <span className="text-slate-600 w-8 inline-block select-none">{idx + 1}.</span>
                                        <span className="text-emerald-400">{step}</span>
                                    </div>
                                ))}
                                <p className="text-blue-400 font-bold border-t border-slate-800 pt-2 mt-4">// Fin del procedimiento</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MatrixCalculator;
