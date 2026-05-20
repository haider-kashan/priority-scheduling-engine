// src/components/ReadyQueue.jsx
"use client";

export default function ReadyQueue({ queue, running }) {
  return (
    <div className="w-full bg-slate-950 p-4 rounded-lg border border-slate-800 flex items-center shadow-inner overflow-x-auto">
      <div className="min-w-[120px] flex flex-col items-center justify-center mr-6 pr-6 border-r border-slate-800">
        <span className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-2">In CPU</span>
        <div className={`w-12 h-12 flex items-center justify-center rounded-lg font-bold text-white shadow-lg ${running && running !== 'Idle' && running !== 'None' ? 'bg-emerald-500' : 'bg-slate-800 text-slate-600 border border-slate-700'}`}>
          {running && running !== 'None' ? running : 'IDLE'}
        </div>
      </div>

      <div className="flex-1">
        <span className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-2 block">Ready Queue (Waiting)</span>
        <div className="flex space-x-3">
          {queue.length === 0 ? (
            <span className="text-slate-600 italic text-sm py-3">Queue is empty</span>
          ) : (
            queue.map((p, i) => (
              <div key={i} className="flex flex-col items-center bg-slate-800 border border-slate-700 rounded p-2 shadow-md animate-fade-in min-w-[60px]">
                <span className="font-bold text-blue-300 text-sm">{p.id}</span>
                <span className="text-[10px] text-slate-400">Pri: {p.priority}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}