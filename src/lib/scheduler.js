// src/lib/scheduler.js

export function calculateScheduling(processes, algorithm, quantum, lowerIsBetter) {
  let pList = processes.map(p => ({ ...p, rt: -1, ct: 0, rem: p.bt }));
  let time = 0;
  let completed = 0;
  let gantt = [];
  let history = []; // NEW: Stores the state at every millisecond!
  
  let currentProcess = null; 
  let currentId = null;      
  let rrCounter = 0;
  let rrQueue = []; 
  let lastPriority = null;

  // Snapshot at Time = 0
  history.push({ time: 0, running: 'None', readyQueue: pList.filter(p => p.at === 0), ganttSoFar: [] });

  while (completed < pList.length) {
    let available = pList.filter(p => p.at <= time && p.rem > 0);

    if (available.length === 0) {
      if (gantt.length > 0 && gantt[gantt.length - 1].id === "Idle") {
        gantt[gantt.length - 1].end = time + 1;
      } else {
        gantt.push({ id: "Idle", start: time, end: time + 1 });
      }
      currentProcess = null;
      currentId = null;
      time++;
      
      // Record Idle History
      history.push({ time, running: 'Idle', readyQueue: [], ganttSoFar: JSON.parse(JSON.stringify(gantt)) });
      continue;
    }

    let selected = null;

    if (algorithm === 'non-preemptive') {
      if (currentProcess && currentProcess.rem > 0) {
        selected = currentProcess;
      } else {
        let targetPriority = lowerIsBetter ? Math.min(...available.map(p => p.priority)) : Math.max(...available.map(p => p.priority));
        let candidates = available.filter(p => p.priority === targetPriority);
        selected = candidates.reduce((prev, curr) => (prev.at < curr.at) ? prev : curr);
      }
    } 
    else if (algorithm === 'preemptive') {
      let targetPriority = lowerIsBetter ? Math.min(...available.map(p => p.priority)) : Math.max(...available.map(p => p.priority));
      let candidates = available.filter(p => p.priority === targetPriority);
      selected = candidates.reduce((prev, curr) => (prev.at < curr.at) ? prev : curr);
    } 
    else if (algorithm === 'preemptive-rr') {
      let targetPriority = lowerIsBetter ? Math.min(...available.map(p => p.priority)) : Math.max(...available.map(p => p.priority));
      let candidates = available.filter(p => p.priority === targetPriority);

      if (targetPriority !== lastPriority) {
        rrQueue = candidates.map(c => c.id);
        rrCounter = 0;
        lastPriority = targetPriority;
      } else {
        candidates.forEach(c => {
          if (!rrQueue.includes(c.id)) rrQueue.push(c.id);
        });
        rrQueue = rrQueue.filter(id => candidates.some(c => c.id === id));
      }

      if (candidates.length === 1) {
        selected = candidates[0];
        rrCounter = 0;
      } else {
        if (currentId && candidates.some(c => c.id === currentId)) {
          if (rrCounter >= quantum) {
            let idx = rrQueue.indexOf(currentId);
            if (idx !== -1) {
              rrQueue.splice(idx, 1);
              rrQueue.push(currentId); 
            }
            rrCounter = 0;
          }
        } else {
          rrCounter = 0;
        }
        let nextId = rrQueue[0];
        selected = candidates.find(c => c.id === nextId);
      }
    }

    if (selected.rt === -1) selected.rt = time - selected.at; 
    selected.rem -= 1;
    currentProcess = selected;

    if (gantt.length > 0 && gantt[gantt.length - 1].id === selected.id) {
      gantt[gantt.length - 1].end = time + 1; 
    } else {
      gantt.push({ id: selected.id, start: time, end: time + 1 }); 
    }

    if (currentId === selected.id) rrCounter++;
    else { currentId = selected.id; rrCounter = 1; }

    time++;

    if (selected.rem === 0) {
      selected.ct = time; 
      completed++;
      rrQueue = rrQueue.filter(id => id !== selected.id);
      rrCounter = 0;
      currentId = null;
      currentProcess = null; 
    }

    // NEW: Record the snapshot at the end of this tick
    let waitingList = pList.filter(p => p.at <= time && p.rem > 0 && p.id !== selected.id);
    history.push({
      time: time,
      running: selected.id,
      readyQueue: waitingList,
      ganttSoFar: JSON.parse(JSON.stringify(gantt)) // Deep copy
    });
  }

  let finalResults = pList.map(p => {
    let tat = p.ct - p.at;
    let wt = tat - p.bt;
    return { ...p, tat, wt };
  });

  return { finalResults, gantt, history, totalTime: time };
}