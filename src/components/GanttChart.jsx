// src/components/GanttChart.jsx
"use client";

export default function GanttChart({ ganttData, totalTime }) {
  if (!ganttData || ganttData.length === 0) {
    return <p className="text-slate-500 italic text-sm md:text-base">Add processes and run simulation to generate chart.</p>;
  }

  const processColors = [
    'bg-blue-600', 'bg-emerald-600', 'bg-orange-600', 
    'bg-purple-600', 'bg-rose-600', 'bg-teal-600', 
    'bg-indigo-600', 'bg-pink-600'
  ];

  const getBlockColor = (id) => {
    if (id === 'Idle') return 'bg-slate-800'; 
    const numMatch = id.match(/\d+/);
    if (numMatch) {
      const index = (parseInt(numMatch[0], 10) - 1) % processColors.length;
      return processColors[index];
    }
    return 'bg-blue-600';
  };

  const uniqueProcesses = [...new Set(ganttData.filter(b => b.id !== 'Idle').map(b => b.id))];
  uniqueProcesses.sort((a, b) => {
    const numA = parseInt(a.replace('P', '')) || 0;
    const numB = parseInt(b.replace('P', '')) || 0;
    return numA - numB;
  });

  // THE FIX: Safely determine the max time for the animation scale
  const maxTime = totalTime || (ganttData.length > 0 ? ganttData[ganttData.length - 1].end : 1);

  return (
    <div className="w-full mt-2 pb-12 px-2 md:px-6">
      
      <div className="flex flex-wrap gap-3 md:gap-4 mb-6 justify-center bg-slate-950 py-2 px-4 rounded-lg border border-slate-800">
        <span className="text-slate-400 text-xs md:text-sm font-semibold mr-2">Legend:</span>
        {uniqueProcesses.map(id => (
          <div key={id} className="flex items-center space-x-1 md:space-x-2">
            <div className={`w-3 h-3 rounded-full shadow-sm ${getBlockColor(id)}`}></div>
            <span className="text-xs md:text-sm text-gray-200 font-bold">{id}</span>
          </div>
        ))}
      </div>

      <div className="w-full flex h-16 md:h-20 text-sm shadow-xl relative">
        <span className="absolute -bottom-7 left-0 -translate-x-1/2 text-[10px] md:text-xs font-bold text-slate-400">0</span>
        <div className="absolute -bottom-2 left-0 h-3 border-l border-slate-500"></div>

        {ganttData.map((block, i) => {
          const bgClass = getBlockColor(block.id);
          const duration = block.end - block.start;
          
          // THE FIX: Uses maxTime so the chart scales perfectly during animation
          const percentageWidth = (duration / maxTime) * 100;
          
          return (
            <div 
              key={i} 
              style={{ width: `${percentageWidth}%` }} 
              title={`${block.id} | Start: ${block.start}ms | End: ${block.end}ms | Duration: ${duration}ms`}
              className={`relative flex flex-col justify-center items-center border-r border-slate-900/80 ${bgClass} hover:brightness-110 hover:z-20 transition-all cursor-crosshair
                ${i === 0 ? 'rounded-l-md' : ''}
              `}
            >
              {percentageWidth > 4 && (
                <>
                  <span className="font-bold text-white text-xs md:text-base drop-shadow-md">{block.id}</span>
                  <span className="text-[8px] md:text-[10px] text-white/90 font-medium drop-shadow-md">{duration}ms</span>
                </>
              )}
              
              <div className={`absolute ${i % 2 === 0 ? '-bottom-2 h-3' : '-bottom-6 h-7'} right-0 border-r border-slate-500`}></div>
              
              <span className={`absolute ${i % 2 === 0 ? '-bottom-7' : '-bottom-11'} right-0 translate-x-1/2 text-[10px] md:text-xs font-bold text-slate-400 whitespace-nowrap z-10`}>
                {block.end}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}