// src/app/page.js
"use client";

import { useState, useEffect } from 'react';
import { calculateScheduling } from '@/lib/scheduler'; 
import GanttChart from '@/components/GanttChart';
import ProcessInputForm from '@/components/ProcessInputForm';
import AlgorithmSettings from '@/components/AlgorithmSettings';
import ResultsTable from '@/components/ResultsTable';
import PlaybackControls from '@/components/PlaybackControls'; 
import ReadyQueue from '@/components/ReadyQueue'; 

export default function Home() {
  const [processes, setProcesses] = useState([]);
  const [algorithm, setAlgorithm] = useState('preemptive-rr');
  const [quantum, setQuantum] = useState(2);
  const [lowerIsBetter, setLowerIsBetter] = useState(true);
  
  const [results, setResults] = useState([]);
  const [simulationData, setSimulationData] = useState(null); 
  const [currentTick, setCurrentTick] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Removed "Strict" from here
  const algorithmNames = {
    'non-preemptive': 'Non-Preemptive Priority',
    'preemptive': 'Preemptive Priority',
    'preemptive-rr': 'Priority + Round Robin'
  };

  useEffect(() => {
    let interval;
    if (isPlaying && simulationData && currentTick < simulationData.totalTime) {
      interval = setInterval(() => {
        setCurrentTick(prev => prev + 1);
      }, 800); 
    } else if (simulationData && currentTick >= simulationData.totalTime) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTick, simulationData]);

  const handleAddProcess = (newProcessData) => {
    let nextIdNum = 1;
    if (processes.length > 0) {
      const existingNumbers = processes.map(p => parseInt(p.id.replace('P', '')));
      nextIdNum = Math.max(...existingNumbers) + 1;
    }
    setProcesses([...processes, { ...newProcessData, id: `P${nextIdNum}` }]);
  };

  const handleRemoveProcess = (idToRemove) => {
    setProcesses(processes.filter(p => p.id !== idToRemove));
    setSimulationData(null); setIsPlaying(false);
  };

  const handleReset = () => {
    setProcesses([]); setResults([]); setSimulationData(null); setIsPlaying(false);
  };

  const loadPreset = (type) => {
    setSimulationData(null); setIsPlaying(false); setLowerIsBetter(true);
    if (type === 'non-preemptive') {
      setProcesses([
        { id: 'P1', at: 0, bt: 10, priority: 3 }, { id: 'P2', at: 1, bt: 1, priority: 1 },
        { id: 'P3', at: 2, bt: 2, priority: 4 }, { id: 'P4', at: 3, bt: 1, priority: 5 }, { id: 'P5', at: 4, bt: 5, priority: 2 }
      ]);
      setAlgorithm('non-preemptive');
    } else if (type === 'preemptive') {
      setProcesses([
        { id: 'P1', at: 0, bt: 8, priority: 3 }, { id: 'P2', at: 2, bt: 4, priority: 2 }, { id: 'P3', at: 4, bt: 2, priority: 1 }
      ]);
      setAlgorithm('preemptive');
    } else if (type === 'preemptive-rr') {
      setProcesses([
        { id: 'P1', at: 0, bt: 5, priority: 1 }, { id: 'P2', at: 0, bt: 4, priority: 1 }, { id: 'P3', at: 2, bt: 2, priority: 2 }
      ]);
      setAlgorithm('preemptive-rr'); setQuantum(2);
    }
  };

  const handleRunSimulation = () => {
    if (processes.length === 0) return alert("Add some processes first!");
    const output = calculateScheduling(processes, algorithm, quantum, lowerIsBetter);
    setResults(output.finalResults);
    setSimulationData(output); 
    setCurrentTick(0); 
    setIsPlaying(true); 
  };

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8 bg-slate-950 text-white font-sans">
      
      {/* Centered Header and removed the v3.0 badge */}
      <header className="mb-8 w-full text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-blue-400 tracking-tight">Priority Scheduling Engine</h1>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        
        {/* --- LEFT COLUMN --- */}
        <div className="xl:col-span-4 bg-slate-900 rounded-xl shadow-lg border border-slate-800 flex flex-col xl:sticky xl:top-6 xl:max-h-[calc(100vh-3rem)] xl:z-30">
          <div className="p-4 border-b border-slate-800 bg-slate-900/50 rounded-t-xl">
            <h2 className="text-xl font-bold text-slate-100">{algorithmNames[algorithm]}</h2>
            <p className="text-xs text-slate-400 mt-1">Configure rules and manage queue</p>
          </div>
          <div className="p-4 overflow-y-auto flex-1 space-y-5 custom-scrollbar bg-slate-900">
            <section><AlgorithmSettings algorithm={algorithm} setAlgorithm={setAlgorithm} quantum={quantum} setQuantum={setQuantum} lowerIsBetter={lowerIsBetter} setLowerIsBetter={setLowerIsBetter} /></section>
            <section className="pt-5 border-t border-slate-800"><h3 className="text-base font-semibold mb-3 text-slate-200">Add New Process</h3><ProcessInputForm onAddProcess={handleAddProcess} lowerIsBetter={lowerIsBetter} /></section>
          </div>
          <div className="p-4 bg-slate-900 border-t border-slate-800 rounded-b-xl xl:z-40 shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.4)] relative">
            <div className="grid grid-cols-3 gap-3">
              <button type="button" onClick={handleReset} className="col-span-1 bg-slate-800 hover:bg-rose-900/50 text-slate-300 py-2.5 rounded text-sm font-semibold border border-slate-700">Clear All</button>
              <button type="button" onClick={handleRunSimulation} className="col-span-2 bg-blue-600 hover:bg-blue-500 py-2.5 rounded text-white text-sm font-bold shadow-lg shadow-blue-900/40">Run Simulation 🚀</button>
            </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN --- */}
        <div className="xl:col-span-8 space-y-6 pb-12 z-10">
          
          <div className="flex flex-wrap gap-2 md:gap-3 bg-slate-900 p-3 md:p-4 rounded-xl shadow border border-slate-800 items-center">
            <span className="text-slate-400 font-medium mr-1 text-xs uppercase tracking-wider">Quick Load:</span>
            <button type="button" onClick={() => loadPreset('non-preemptive')} className="bg-slate-800 hover:bg-slate-700 text-[11px] md:text-xs py-1.5 px-2 md:px-3 rounded text-purple-300 border border-slate-700 font-medium">Non-Preemptive</button>
            {/* Removed "Strict" from this button text */}
            <button type="button" onClick={() => loadPreset('preemptive')} className="bg-slate-800 hover:bg-slate-700 text-[11px] md:text-xs py-1.5 px-2 md:px-3 rounded text-emerald-300 border border-slate-700 font-medium">Preemptive</button>
            <button type="button" onClick={() => loadPreset('preemptive-rr')} className="bg-slate-800 hover:bg-slate-700 text-[11px] md:text-xs py-1.5 px-2 md:px-3 rounded text-blue-300 border border-slate-700 font-medium">Priority + RR</button>
          </div>

          {simulationData && (
            <PlaybackControls 
              currentTick={currentTick} 
              maxTick={simulationData.totalTime} 
              isPlaying={isPlaying} 
              togglePlay={() => setIsPlaying(!isPlaying)}
              stepForward={() => setCurrentTick(p => Math.min(p + 1, simulationData.totalTime))}
              stepBack={() => setCurrentTick(p => Math.max(p - 1, 0))}
              skipToEnd={() => { setCurrentTick(simulationData.totalTime); setIsPlaying(false); }}
            />
          )}

          {simulationData && (
            <ReadyQueue 
              queue={simulationData.history[currentTick]?.readyQueue || []} 
              running={simulationData.history[currentTick]?.running} 
            />
          )}

          <div className="bg-slate-900 p-4 md:p-6 rounded-xl shadow-lg border border-slate-800 flex flex-col justify-center items-center">
            <h3 className="text-gray-400 mb-4 w-full text-left font-semibold text-sm md:text-base">Live Executing Gantt Chart</h3>
            <GanttChart 
              ganttData={simulationData ? simulationData.history[currentTick]?.ganttSoFar : []} 
              totalTime={simulationData ? simulationData.totalTime : 0} 
            />
          </div>

          <ResultsTable processes={processes} results={results} onRemoveProcess={handleRemoveProcess} />
        </div>
      </div>
    </div>
  );
}