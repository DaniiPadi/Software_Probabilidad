import { useState } from 'react'
import StatisticsModal from './components/StatisticsModal'
import MatrixCalculator from './components/MatrixCalculator.tsx'
import './App.css'

function App() {
  const [view, setView] = useState<'stats' | 'matrices'>('stats')

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-4 md:p-8">
      <div className="w-full max-w-5xl mb-6 flex justify-center">
        <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-200 flex gap-1">
          <button
            onClick={() => setView('stats')}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${view === 'stats' ? 'bg-emerald-500 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
          >
            Estadísticas
          </button>
          <button
            onClick={() => setView('matrices')}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${view === 'matrices' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'
              }`}
          >
            Matrices
          </button>
        </div>
      </div>

      {view === 'stats' ? <StatisticsModal /> : <MatrixCalculator />}
    </div>
  )
}

export default App
