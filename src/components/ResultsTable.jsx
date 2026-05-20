// src/components/ResultsTable.jsx
"use client";
export default function ResultsTable({ processes, results, onRemoveProcess }) {
  
  // Calculate Averages dynamically
  let avgWT = 0;
  let avgTAT = 0;
  
  if (results.length > 0) {
    const totalWT = results.reduce((acc, curr) => acc + curr.wt, 0);
    const totalTAT = results.reduce((acc, curr) => acc + curr.tat, 0);
    avgWT = (totalWT / results.length).toFixed(2);
    avgTAT = (totalTAT / results.length).toFixed(2);
  }

  const headers = [
    { label: 'Process', title: 'Process ID' },
    { label: 'AT', title: 'Arrival Time' },
    { label: 'BT', title: 'Burst Time' },
    { label: 'Priority', title: 'Priority Level' },
    { label: 'CT', title: 'Completion Time' },
    { label: 'TAT', title: 'Turnaround Time (CT - AT)' },
    { label: 'WT', title: 'Waiting Time (TAT - BT)' },
    { label: 'RT', title: 'Response Time' },
    { label: 'Action', title: 'Delete Process' }
  ];

  return (
    <div className="bg-slate-900 rounded-xl shadow-lg border border-slate-800 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-950 text-gray-400 border-b border-slate-800">
            <tr>
              {headers.map((h, i) => (
                <th key={i} title={h.title} className="p-4 font-semibold cursor-help border-b border-slate-800">
                  {h.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {processes.length === 0 ? (
              <tr><td colSpan="9" className="p-8 text-center text-slate-500 italic">No processes added yet.</td></tr>
            ) : (
              processes.map((p) => {
                const res = results.find(r => r.id === p.id);
                return (
                  <tr key={p.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 font-bold text-gray-200">{p.id}</td>
                    <td className="p-4 text-gray-300">{p.at}</td>
                    <td className="p-4 text-gray-300">{p.bt}</td>
                    <td className="p-4 text-blue-400 font-semibold">{p.priority}</td>
                    <td className="p-4 text-emerald-400 font-medium">{res ? res.ct : '-'}</td>
                    <td className="p-4 text-purple-400 font-medium">{res ? res.tat : '-'}</td>
                    <td className="p-4 text-amber-400 font-medium">{res ? res.wt : '-'}</td>
                    <td className="p-4 text-rose-400 font-medium">{res ? res.rt : '-'}</td>
                    <td className="p-4">
                      <button onClick={() => onRemoveProcess(p.id)} className="text-slate-500 hover:text-red-400 transition-colors text-xl leading-none" title="Delete Process">&times;</button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
          
          {/* Average Metrics Footer */}
          {results.length > 0 && (
            <tfoot className="bg-slate-950 border-t-2 border-slate-800 text-sm">
              <tr>
                <td colSpan="5" className="p-4 text-right font-bold text-gray-400 uppercase tracking-wider">Averages:</td>
                <td className="p-4 font-bold text-purple-400">{avgTAT} ms</td>
                <td className="p-4 font-bold text-amber-400">{avgWT} ms</td>
                <td colSpan="2"></td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}