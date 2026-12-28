import React from 'react';
import { Printer, X } from 'lucide-react';

export default function LabPdfModal({ onClose, title, lang, code, output }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header no-print">
          <div>
            <div className="section-eyebrow">Academic Print Export</div>
            <h2 style={{ fontSize: '1.25rem' }}>University Lab Record Sheet (A4)</h2>
          </div>
          <div className="ide-toolbar-group">
            <button className="btn btn-primary btn-sm" onClick={() => window.print()}>
              <Printer size={15} /> Print / Save PDF
            </button>
            <button className="btn btn-icon" onClick={onClose}><X size={16} /></button>
          </div>
        </div>

        <div style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
          <div style={{ textAlign: 'center', borderBottom: '2px solid var(--border)', paddingBottom: 12, marginBottom: 16 }}>
            <h3 style={{ fontSize: '1.2rem' }}>VAB-CODE Practical Laboratory Record</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Experiment: {title || 'Client-Side Code Execution Lab'} • Language: {lang.toUpperCase()}
            </p>
          </div>

          <p style={{ marginBottom: 10, fontSize: '0.88rem' }}>
            <strong>1. Aim:</strong> To write, execute, and verify the program in {lang.toUpperCase()} using VAB-CODE in-browser IDE.
          </p>
          <p style={{ marginBottom: 10, fontSize: '0.88rem' }}>
            <strong>2. Source Code:</strong>
          </p>
          <pre className="code-block" style={{ marginBottom: 14 }}>{code}</pre>

          <p style={{ marginBottom: 8, fontSize: '0.88rem' }}>
            <strong>3. Sample Output:</strong>
          </p>
          <pre className="code-block" style={{ marginBottom: 16 }}>{output || 'No output captured yet.'}</pre>

          <p style={{ marginBottom: 8, fontSize: '0.88rem' }}>
            <strong>4. Faculty Evaluation Table:</strong>
          </p>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr>
                {['Preparation (10)', 'Execution (10)', 'Viva Voce (10)', 'Total (30)', 'Faculty Sign'].map((h) => (
                  <th key={h} style={{ border: '1px solid var(--border)', padding: 8, textAlign: 'center' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                {[1, 2, 3, 4, 5].map((i) => (
                  <td key={i} style={{ border: '1px solid var(--border)', padding: 14, textAlign: 'center' }}>&nbsp;</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
