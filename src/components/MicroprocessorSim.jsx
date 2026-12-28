import React, { useState } from 'react';
import { Play, StepForward, RotateCcw } from 'lucide-react';

const DEFAULT_ASM = `; 8085 Addition of Two 8-bit Numbers
MVI A, 15H
MVI B, 27H
ADD B
STA 2050H
HLT`;

const INITIAL_REGS = { A: 0, B: 0, C: 0, D: 0, E: 0, H: 0, L: 0, PC: 0 };

function parseHex(str) {
  return parseInt(str.replace(/H$/i, ''), 16) & 0xff;
}

function parseAddr(str) {
  return parseInt(str.replace(/H$/i, ''), 16) & 0xffff;
}

function hex(val, width = 2) {
  return val.toString(16).toUpperCase().padStart(width, '0');
}

export default function MicroprocessorSim() {
  const [code, setCode] = useState(DEFAULT_ASM);
  const [regs, setRegs] = useState(INITIAL_REGS);
  const [flags, setFlags] = useState({ S: 0, Z: 0, AC: 0, P: 0, CY: 0 });
  const [mem, setMem] = useState({ 0x2050: 0 });
  const [log, setLog] = useState('Ready. Click "Run All" or "Step" to simulate 8085 instructions.');

  const getInstructions = () =>
    code
      .split('\n')
      .map((l) => l.replace(/;.*$/, '').trim())
      .filter(Boolean);

  const reset = () => {
    setRegs(INITIAL_REGS);
    setFlags({ S: 0, Z: 0, AC: 0, P: 0, CY: 0 });
    setMem({ 0x2050: 0 });
    setLog('Simulator reset.');
  };

  const updateFlags = (res, cy = 0) => {
    const val = res & 0xff;
    const ones = val.toString(2).split('1').length - 1;
    setFlags({
      S: (val & 0x80) ? 1 : 0,
      Z: val === 0 ? 1 : 0,
      AC: 0,
      P: ones % 2 === 0 ? 1 : 0,
      CY: cy ? 1 : 0,
    });
  };

  const execOne = (inst, r, m) => {
    const nr = { ...r };
    const nm = { ...m };
    const parts = inst.replace(/,/g, ' ').trim().split(/\s+/);
    const op = parts[0].toUpperCase();

    if (op === 'MVI') {
      nr[parts[1].toUpperCase()] = parseHex(parts[2]);
    } else if (op === 'MOV') {
      nr[parts[1].toUpperCase()] = nr[parts[2].toUpperCase()] ?? 0;
    } else if (op === 'ADD') {
      const sum = nr.A + (nr[parts[1].toUpperCase()] ?? 0);
      updateFlags(sum, sum > 0xff);
      nr.A = sum & 0xff;
    } else if (op === 'ADI') {
      const sum = nr.A + parseHex(parts[1]);
      updateFlags(sum, sum > 0xff);
      nr.A = sum & 0xff;
    } else if (op === 'SUB') {
      const diff = nr.A - (nr[parts[1].toUpperCase()] ?? 0);
      updateFlags(diff, diff < 0);
      nr.A = diff & 0xff;
    } else if (op === 'INR') {
      const k = parts[1].toUpperCase();
      nr[k] = (nr[k] + 1) & 0xff;
      updateFlags(nr[k]);
    } else if (op === 'DCR') {
      const k = parts[1].toUpperCase();
      nr[k] = (nr[k] - 1) & 0xff;
      updateFlags(nr[k]);
    } else if (op === 'CMA') {
      nr.A = (~nr.A) & 0xff;
    } else if (op === 'STA') {
      nm[parseAddr(parts[1])] = nr.A;
    } else if (op === 'LDA') {
      nr.A = nm[parseAddr(parts[1])] ?? 0;
    } else if (op === 'HLT') {
      return { nr, nm, halted: true };
    }
    return { nr, nm, halted: false };
  };

  const runAll = () => {
    const insts = getInstructions();
    let r = { ...INITIAL_REGS };
    let m = { 0x2050: 0 };
    const logs = [];
    for (let i = 0; i < insts.length; i++) {
      const res = execOne(insts[i], r, m);
      r = { ...res.nr, PC: i + 1 };
      m = res.nm;
      logs.push(`[${hex(i, 4)}] ${insts[i]} -> A=${hex(r.A)}H`);
      if (res.halted) {
        logs.push('✓ HLT reached.');
        break;
      }
    }
    setRegs(r);
    setMem(m);
    setLog(logs.join('\n'));
  };

  const step = () => {
    const insts = getInstructions();
    if (regs.PC >= insts.length) {
      setLog('Program completed. Click Reset to run again.');
      return;
    }
    const inst = insts[regs.PC];
    const res = execOne(inst, regs, mem);
    setRegs({ ...res.nr, PC: regs.PC + 1 });
    setMem(res.nm);
    setLog(`Executed [${hex(regs.PC, 4)}]: ${inst} -> A=${hex(res.nr.A)}H`);
  };

  return (
    <div className="section container">
      <div className="section-header">
        <div>
          <div className="section-eyebrow">MPMC Workstation</div>
          <h2 className="section-title">8085 Microprocessor Simulator</h2>
        </div>
        <div className="ide-toolbar-group">
          <button className="btn btn-sm" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <button className="btn btn-sm" onClick={step}><StepForward size={14} /> Step</button>
          <button className="btn btn-primary btn-sm" onClick={runAll}><Play size={14} /> Run All</button>
        </div>
      </div>

      <div className="card-grid-2">
        <div className="card">
          <h3>8085 Assembly Editor</h3>
          <textarea
            className="code-textarea"
            style={{ background: 'var(--bg-input)', borderRadius: 10, border: '1px solid var(--border)', minHeight: 220 }}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <div className="code-block" style={{ minHeight: 90, fontSize: '0.78rem' }}>{log}</div>
        </div>

        <div className="card">
          <h3>Live Register Bank</h3>
          <div className="reg-grid">
            {Object.entries(regs).map(([k, v]) => (
              <div className="reg-box" key={k}>
                <div className="reg-name">{k}</div>
                <div className="reg-val">{hex(v, k === 'PC' ? 4 : 2)}H</div>
              </div>
            ))}
          </div>

          <h3 style={{ marginTop: 10 }}>Condition Flags</h3>
          <div className="flag-row">
            {Object.entries(flags).map(([k, v]) => (
              <div className={`flag-pill ${v ? 'on' : ''}`} key={k}>{k}: {v}</div>
            ))}
          </div>

          <h3 style={{ marginTop: 10 }}>Memory Map</h3>
          <div className="code-block">
            {Object.entries(mem).map(([addr, val]) => `${hex(Number(addr), 4)}H  :  ${hex(val)}H (${val})`).join('\n')}
          </div>
        </div>
      </div>
    </div>
  );
}
