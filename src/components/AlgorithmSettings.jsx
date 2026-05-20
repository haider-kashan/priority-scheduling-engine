// src/components/AlgorithmSettings.jsx
"use client";

export default function AlgorithmSettings({ 
  algorithm, setAlgorithm, 
  quantum, setQuantum, 
  lowerIsBetter, setLowerIsBetter
}) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-400 mb-1">Scheduling Type</label>
        <select 
          value={algorithm} 
          onChange={(e) => setAlgorithm(e.target.value)}
          className="w-full bg-slate-950 rounded p-2 text-white border border-slate-700 focus:border-blue-500 outline-none cursor-pointer font-medium text-blue-300"
        >
          <option value="non-preemptive">Non-Preemptive Priority</option>
          {/* Removed "(Strict)" from the line below */}
          <option value="preemptive">Preemptive Priority</option>
          <option value="preemptive-rr">Priority + Round Robin Tie-Breaker</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-400 mb-1">Priority Rule</label>
        <select 
          value={lowerIsBetter ? "lower" : "higher"} 
          onChange={(e) => setLowerIsBetter(e.target.value === "lower")}
          className="w-full bg-slate-950 rounded p-2 text-white border border-slate-700 focus:border-blue-500 outline-none cursor-pointer text-sm"
        >
          <option value="lower">Lower Number = Higher Priority</option>
          <option value="higher">Higher Number = Higher Priority</option>
        </select>
      </div>

      {algorithm === 'preemptive-rr' && (
        <div className="animate-fade-in">
          <label className="block text-sm font-medium text-gray-400 mb-1">Time Quantum</label>
          <input 
            type="number" min="1" 
            value={quantum} 
            onChange={(e) => setQuantum(Math.max(1, parseInt(e.target.value) || 1))} 
            className="w-full bg-slate-950 rounded p-2 text-white border border-slate-700 focus:border-blue-500 outline-none text-sm" 
          />
        </div>
      )}
    </div>
  );
}