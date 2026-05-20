// src/components/PlaybackControls.jsx
"use client";

export default function PlaybackControls({ currentTick, maxTick, isPlaying, togglePlay, stepForward, stepBack, skipToEnd }) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between bg-slate-900 border border-slate-700 p-4 rounded-xl shadow-lg w-full">
      <div className="text-slate-300 font-mono text-sm mb-4 sm:mb-0 bg-slate-950 px-4 py-2 rounded-lg border border-slate-800">
        Time: <span className="text-blue-400 font-bold text-lg ml-2">{currentTick}</span> / {maxTick} ms
      </div>
      
      <div className="flex space-x-2">
        <button type="button" onClick={stepBack} disabled={currentTick === 0} className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 rounded transition text-slate-300">
          ⏮ Step
        </button>
        <button type="button" onClick={togglePlay} className={`px-6 py-2 rounded font-bold transition text-white ${isPlaying ? 'bg-amber-600 hover:bg-amber-500' : 'bg-emerald-600 hover:bg-emerald-500'}`}>
          {isPlaying ? '⏸ Pause' : '▶ Play'}
        </button>
        <button type="button" onClick={stepForward} disabled={currentTick === maxTick} className="p-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 rounded transition text-slate-300">
          Step ⏭
        </button>
        <button type="button" onClick={skipToEnd} disabled={currentTick === maxTick} className="px-4 py-2 bg-slate-800 hover:bg-blue-600 hover:text-white disabled:opacity-50 rounded transition text-slate-400 text-sm font-semibold">
          Skip to End
        </button>
      </div>
    </div>
  );
}