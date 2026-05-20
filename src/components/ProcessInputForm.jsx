// src/components/ProcessInputForm.jsx
"use client";
import { useState } from 'react';

export default function ProcessInputForm({ onAddProcess, lowerIsBetter }) {
  const [newProcess, setNewProcess] = useState({ at: 0, bt: 1, priority: 1 });

  const blockInvalidChars = (e) => {
    if (['e', 'E', '+', '-'].includes(e.key)) {
      e.preventDefault();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newProcess.at < 0 || newProcess.bt < 1 || newProcess.priority < 0) {
      return alert("Please enter valid positive numbers.");
    }
    onAddProcess(newProcess);
    setNewProcess({ at: 0, bt: 1, priority: 1 }); 
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* 3-Column Grid for an ultra-compact row */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1">Arrival Time</label>
          <input 
            type="number" min="0" onKeyDown={blockInvalidChars}
            value={newProcess.at} 
            onChange={(e) => setNewProcess({...newProcess, at: Math.max(0, parseInt(e.target.value) || 0)})} 
            className="w-full bg-slate-950 rounded p-2 text-white text-sm border border-slate-700 focus:border-blue-500 outline-none" required 
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1">Burst Time</label>
          <input 
            type="number" min="1" onKeyDown={blockInvalidChars}
            value={newProcess.bt} 
            onChange={(e) => setNewProcess({...newProcess, bt: Math.max(1, parseInt(e.target.value) || 1)})} 
            className="w-full bg-slate-950 rounded p-2 text-white text-sm border border-slate-700 focus:border-blue-500 outline-none" required 
          />
        </div>
        <div>
          {/* Condensed the Priority Label to fit the new column */}
          <label className="block text-xs font-medium text-gray-400 mb-1 whitespace-nowrap">
            Priority <span className="text-blue-400">({lowerIsBetter ? 'Low=VIP' : 'High=VIP'})</span>
          </label>
          <input 
            type="number" min="1" onKeyDown={blockInvalidChars}
            value={newProcess.priority} 
            onChange={(e) => setNewProcess({...newProcess, priority: Math.max(1, parseInt(e.target.value) || 1)})} 
            className="w-full bg-slate-950 rounded p-2 text-white text-sm border border-slate-700 focus:border-blue-500 outline-none" required 
          />
        </div>
      </div>
      <button type="submit" className="w-full bg-slate-800 hover:bg-slate-700 transition py-2 rounded text-white text-sm font-semibold border border-slate-700">
        + Add Process
      </button>
    </form>
  );
}