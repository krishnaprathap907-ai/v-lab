import React, { useState, useRef } from 'react';
import { Play, RotateCcw, Shuffle } from 'lucide-react';

function randomArray(n = 22) {
  return Array.from({ length: n }, () => Math.floor(Math.random() * 88) + 12);
}

export default function DsaPlayground() {
  const [arr, setArr] = useState(() => randomArray(22));
  const [algo, setAlgo] = useState('bubble');
  const [speed, setSpeed] = useState(40);
  const [active, setActive] = useState([]);
  const [sorted, setSorted] = useState([]);
  const [running, setRunning] = useState(false);
  const [steps, setSteps] = useState(0);
  const stopRef = useRef(false);

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const reset = () => {
    stopRef.current = true;
    setRunning(false);
    setActive([]);
    setSorted([]);
    setSteps(0);
    setArr(randomArray(22));
  };

  const runSort = async () => {
    stopRef.current = false;
    setRunning(true);
    setSorted([]);
    setSteps(0);
    const a = [...arr];
    const n = a.length;
    let count = 0;

    if (algo === 'bubble') {
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          if (stopRef.current) return;
          setActive([j, j + 1]);
          count++;
          setSteps(count);
          if (a[j] > a[j + 1]) {
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
            setArr([...a]);
          }
          await sleep(Math.max(10, 120 - speed));
        }
        setSorted((prev) => [...prev, n - i - 1]);
      }
    } else if (algo === 'selection') {
      for (let i = 0; i < n; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
          if (stopRef.current) return;
          setActive([minIdx, j]);
          count++;
          setSteps(count);
          if (a[j] < a[minIdx]) minIdx = j;
          await sleep(Math.max(10, 120 - speed));
        }
        [a[i], a[minIdx]] = [a[minIdx], a[i]];
        setArr([...a]);
        setSorted((prev) => [...prev, i]);
      }
    } else {
      for (let i = 1; i < n; i++) {
        const key = a[i];
        let j = i - 1;
        while (j >= 0 && a[j] > key) {
          if (stopRef.current) return;
          setActive([j, j + 1]);
          count++;
          setSteps(count);
          a[j + 1] = a[j];
          setArr([...a]);
          j--;
          await sleep(Math.max(10, 120 - speed));
        }
        a[j + 1] = key;
        setArr([...a]);
      }
      setSorted(a.map((_, idx) => idx));
    }
    setActive([]);
    setRunning(false);
  };

  return (
    <div className="section container">
      <div className="section-header">
        <div>
          <div className="section-eyebrow">Interactive Simulator</div>
          <h2 className="section-title">Advanced DSA Playground</h2>
        </div>
        <div className="badge-row">
          <span className="badge badge-accent">Comparisons: {steps}</span>
          <span className="badge">{algo === 'bubble' ? 'O(n²)' : algo === 'selection' ? 'O(n²)' : 'O(n²) / Best O(n)'}</span>
        </div>
      </div>

      <div className="card">
        <div className="ide-toolbar" style={{ borderRadius: 10 }}>
          <div className="ide-toolbar-group">
            <select
              className="select-input"
              value={algo}
              disabled={running}
              onChange={(e) => setAlgo(e.target.value)}
            >
              <option value="bubble">Bubble Sort</option>
              <option value="selection">Selection Sort</option>
              <option value="insertion">Insertion Sort</option>
            </select>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 8 }}>
              Speed
              <input
                type="range"
                min="10"
                max="110"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
              />
            </label>
          </div>
          <div className="ide-toolbar-group">
            <button className="btn btn-sm" onClick={reset} disabled={running}>
              <Shuffle size={14} /> Shuffle
            </button>
            <button className="btn btn-sm" onClick={reset}>
              <RotateCcw size={14} /> Reset
            </button>
            <button className="btn btn-primary btn-sm" onClick={runSort} disabled={running}>
              <Play size={14} /> {running ? 'Sorting...' : 'Visualize Sort'}
            </button>
          </div>
        </div>

        <div className="dsa-stage">
          {arr.map((val, idx) => (
            <div
              key={idx}
              className={`dsa-bar ${active.includes(idx) ? 'active' : sorted.includes(idx) ? 'sorted' : ''}`}
              style={{ height: `${val}%` }}
              title={`Index ${idx}: ${val}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
