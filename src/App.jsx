import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Play,
  BookOpen,
  Compass,
  Cpu,
  Code2,
  FileText,
  Copy,
  Download,
  Share2,
  RotateCcw,
  Trash2,
  Upload,
  CheckCircle2,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Sun,
  Moon,
  Droplets,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  LANGUAGES,
  DSA_STARTERS,
  ALL_LABS,
  EXPLORE_SIMULATORS,
  EXPLORE_RUNTIMES,
  DAILY_QUIZ,
  FAQS,
} from './data/catalog.js';
import { executeCode } from './utils/runner.js';
import DsaPlayground from './components/DsaPlayground.jsx';
import MicroprocessorSim from './components/MicroprocessorSim.jsx';
import LabPdfModal from './components/LabPdfModal.jsx';

export default function App() {
  const [page, setPage] = useState('editor');
  const [theme, setTheme] = useState('light');

  // Editor state
  const [lang, setLang] = useState('python');
  const [code, setCode] = useState(() => {
    try {
      return localStorage.getItem('vab_code_python') || LANGUAGES[0].starter;
    } catch {
      return LANGUAGES[0].starter;
    }
  });
  const [stdin, setStdin] = useState('');
  const [output, setOutput] = useState(
    'Welcome to VAB-CODE (vab-code)! Select a language, write your code, and hit Run.'
  );
  const [status, setStatus] = useState('Ready');
  const [execMs, setExecMs] = useState(0);
  const [activeTitle, setActiveTitle] = useState('main.py');
  const [cursor, setCursor] = useState({ ln: 1, col: 1 });
  const [showPdf, setShowPdf] = useState(false);
  const [toast, setToast] = useState('');

  // CV Canvas state
  const canvasRef = useRef(null);
  const [cvImage, setCvImage] = useState(null);
  const [cvFilter, setCvFilter] = useState('none');
  const [cvCount, setCvCount] = useState(0);

  // Labs state (AI & DS only)
  const [semFilter, setSemFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedLab, setSelectedLab] = useState(null);
  const [completedLabs, setCompletedLabs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('vab_completed_labs') || '[]');
    } catch {
      return [];
    }
  });
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('vab_bookmarks') || '[]');
    } catch {
      return [];
    }
  });

  // FAQ state
  const [openFaq, setOpenFaq] = useState(0);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizChoice, setQuizChoice] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const currentLangObj = useMemo(
    () => LANGUAGES.find((l) => l.id === lang) || LANGUAGES[0],
    [lang]
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(`vab_code_${lang}`, code);
    } catch {
      // ignore storage errors
    }
  }, [code, lang]);

  useEffect(() => {
    try {
      localStorage.setItem('vab_completed_labs', JSON.stringify(completedLabs));
    } catch {}
  }, [completedLabs]);

  useEffect(() => {
    try {
      localStorage.setItem('vab_bookmarks', JSON.stringify(bookmarks));
    } catch {}
  }, [bookmarks]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const handleLangChange = (newLang) => {
    setLang(newLang);
    const obj = LANGUAGES.find((l) => l.id === newLang) || LANGUAGES[0];
    let saved = null;
    try {
      saved = localStorage.getItem(`vab_code_${newLang}`);
    } catch {}
    setCode(saved || obj.starter);
    setActiveTitle(obj.file);
    setStatus('Ready');
    setExecMs(0);
  };

  const handleRun = () => {
    const res = executeCode(lang, code, stdin);
    setOutput(res.output);
    setStatus(res.status);
    setExecMs(res.ms);
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRun();
    }
  };

  const updateCursor = (e) => {
    const pos = e.target.selectionStart || 0;
    const before = e.target.value.slice(0, pos).split('\n');
    setCursor({ ln: before.length, col: before[before.length - 1].length + 1 });
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    showToast('Code copied to clipboard');
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentLangObj.file;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    const encoded = btoa(unescape(encodeURIComponent(code)));
    const url = `${window.location.origin}${window.location.pathname}#lang=${lang}&code=${encoded}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Shareable link copied!');
    } catch {
      showToast('Share link ready in URL');
    }
  };

  const openLabInIde = (lab) => {
    setLang(lab.lang);
    setCode(lab.code);
    setActiveTitle(lab.title);
    setSelectedLab(null);
    setPage('editor');
    showToast(`Loaded: ${lab.title}`);
    setTimeout(() => {
      document.getElementById('editorSection')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  // CV Image processing
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      setCvImage(img);
      setCvCount((c) => c + 1);
      applyFilter(img, cvFilter);
    };
    img.src = URL.createObjectURL(file);
  };

  const applyFilter = (img, filter) => {
    const canvas = canvasRef.current;
    if (!canvas || !img) return;
    const ctx = canvas.getContext('2d');
    const maxW = 420;
    const scale = Math.min(1, maxW / img.width);
    canvas.width = img.width * scale;
    canvas.height = img.height * scale;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    if (filter === 'none') return;
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = imgData.data;

    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const gray = 0.299 * r + 0.587 * g + 0.114 * b;
      if (filter === 'grayscale') {
        d[i] = d[i + 1] = d[i + 2] = gray;
      } else if (filter === 'threshold') {
        const v = gray > 128 ? 255 : 0;
        d[i] = d[i + 1] = d[i + 2] = v;
      } else if (filter === 'invert') {
        d[i] = 255 - r;
        d[i + 1] = 255 - g;
        d[i + 2] = 255 - b;
      } else if (filter === 'edge') {
        const v = Math.abs(r - g) + Math.abs(g - b) + Math.abs(b - r);
        const e = v > 45 ? 255 : 0;
        d[i] = d[i + 1] = d[i + 2] = e;
      }
    }
    ctx.putImageData(imgData, 0, 0);
  };

  useEffect(() => {
    if (cvImage) applyFilter(cvImage, cvFilter);
  }, [cvFilter, cvImage]);

  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement('a');
    a.download = `vab-cv-${cvFilter}.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
  };

  const filteredLabs = useMemo(() => {
    return ALL_LABS.filter((lab) => {
      if (semFilter !== 'All' && String(lab.sem) !== semFilter) return false;
      if (
        search &&
        !`${lab.title} ${lab.subject} ${lab.lang}`.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [semFilter, search]);

  const validCompletedCount = useMemo(
    () => completedLabs.filter((id) => ALL_LABS.some((l) => l.id === id)).length,
    [completedLabs]
  );
  const validBookmarksCount = useMemo(
    () => bookmarks.filter((id) => ALL_LABS.some((l) => l.id === id)).length,
    [bookmarks]
  );

  const lineCount = code.split('\n').length;

  const cycleTheme = () => {
    setTheme((t) => (t === 'dark' ? 'ocean' : t === 'ocean' ? 'light' : 'dark'));
  };

  return (
    <div id="top">
      {/* Unified Single-Row Site Header */}
      <header className="site-header no-print">
        <div className="container hdr-main-inner">
          <a
            className="brand"
            href="#top"
            aria-label="Sengunthar Engineering College (Autonomous), Tiruchengode – Home"
            onClick={() => setPage('editor')}
          >
            <img
              className="brand__emblem"
              src="/assets/images/emblem.webp"
              alt="Sengunthar Engineering College emblem"
              width="219"
              height="240"
            />
            <span className="brand__text">
              <span className="brand__name">Sengunthar Engineering College</span>
              <span className="brand__sub">(Autonomous), Tiruchengode</span>
              <span className="brand__note">
                (Approved by AICTE, New Delhi &amp; Affiliated to Anna University, Chennai)
                <br />
                Recognized Under Section 2(f) &amp; 12(B) of the UGC Act, 1956
              </span>
            </span>
          </a>

          <div className="hdr-right">
            <nav className="nav-links" aria-label="Main navigation">
              <button className={`nav-link ${page === 'editor' ? 'active' : ''}`} onClick={() => setPage('editor')}>
                <Code2 size={14} /> Editor
              </button>
              <button className={`nav-link ${page === 'labs' ? 'active' : ''}`} onClick={() => setPage('labs')}>
                <BookOpen size={14} /> Labs ({ALL_LABS.length})
              </button>
              <button className={`nav-link ${page === 'explore' ? 'active' : ''}`} onClick={() => setPage('explore')}>
                <Compass size={14} /> Explore
              </button>
              <button className={`nav-link ${page === 'dsa' ? 'active' : ''}`} onClick={() => setPage('dsa')}>
                <Sparkles size={14} /> DSA
              </button>
              <button className={`nav-link ${page === 'microprocessor' ? 'active' : ''}`} onClick={() => setPage('microprocessor')}>
                <Cpu size={14} /> MPMC
              </button>
              
            </nav>

            <div className="nav-actions">
              <button className="btn btn-icon" onClick={cycleTheme} title={`Theme: ${theme}`}>
                {theme === 'light' ? <Sun size={15} /> : theme === 'ocean' ? <Droplets size={15} /> : <Moon size={15} />}
              </button>
              <button className="btn btn-primary btn-sm" onClick={() => setShowPdf(true)}>
                <FileText size={14} /> Lab PDF
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {page === 'editor' && (
          <>
            {/* Hero */}
            <section className="hero container">
              <div className="hero-pill">
                <Droplets size={14} /> Client-Side IDE & Computer Science Learning Workbench
              </div>
              <h1>VAB-CODE — In-Browser Compiler & Engineering Labs</h1>
              <p>
                Write, run, format, and export Lab PDFs in Python 3.11 WASM, SQLite WASM, C, C++, Java, and
                HTML/CSS/JS directly in your browser with instant client-side execution and zero server setup.
              </p>
              <div className="hero-ctas">
                <a href="#editorSection" className="btn btn-primary">
                  <Play size={15} /> Start Coding Now
                </a>
                <button className="btn" onClick={() => setPage('labs')}>
                  <BookOpen size={15} /> Browse AI & DS Labs ({ALL_LABS.length})
                </button>
                <button className="btn" onClick={() => setPage('explore')}>
                  Explore All 14+ Tools →
                </button>
              </div>
              <div className="stats-row">
                <div className="stat-card"><div className="stat-value">8</div><div className="stat-label">Runtimes</div></div>
                <div className="stat-card"><div className="stat-value">{ALL_LABS.length}</div><div className="stat-label">AI & DS Labs</div></div>
                <div className="stat-card"><div className="stat-value">14+</div><div className="stat-label">CS Toolkits</div></div>
                <div className="stat-card"><div className="stat-value">100%</div><div className="stat-label">Free & Private</div></div>
              </div>
            </section>

            {/* IDE Workbench */}
            <section id="editorSection" className="container">
              <div className="ide-shell">
                <div className="ide-toolbar">
                  <div className="ide-toolbar-group">
                    <select
                      className="select-input"
                      value={lang}
                      onChange={(e) => handleLangChange(e.target.value)}
                    >
                      {LANGUAGES.map((l) => (
                        <option key={l.id} value={l.id}>{l.label}</option>
                      ))}
                    </select>

                    <select
                      className="select-input"
                      defaultValue=""
                      onChange={(e) => {
                        const s = DSA_STARTERS.find((x) => x.name === e.target.value);
                        if (s) {
                          setLang(s.lang);
                          setCode(s.code);
                          setActiveTitle(s.name);
                          showToast(`Loaded starter: ${s.name}`);
                        }
                        e.target.value = '';
                      }}
                    >
                      <option value="" disabled>🚀 DSA Starters</option>
                      {DSA_STARTERS.map((s) => (
                        <option key={s.name} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="ide-toolbar-group">
                    <button className="btn btn-sm" onClick={handleCopy} title="Copy code"><Copy size={14} /> Copy</button>
                    <button className="btn btn-sm" onClick={handleDownload} title="Download file"><Download size={14} /> Download</button>
                    <button className="btn btn-sm" onClick={handleShare} title="Copy share link"><Share2 size={14} /> Share</button>
                    <button
                      className="btn btn-sm"
                      onClick={() => {
                        setCode(currentLangObj.starter);
                        showToast('Reset to default starter');
                      }}
                    >
                      <RotateCcw size={14} /> Reset
                    </button>
                    <button className="btn btn-primary btn-sm" onClick={handleRun}>
                      <Play size={14} /> Run Code
                    </button>
                  </div>
                </div>

                <div className="ide-grid">
                  {/* Left: Editor */}
                  <div className="ide-pane ide-pane-left">
                    <div className="pane-header">
                      <span className="file-tab">{currentLangObj.file}</span>
                      <span className="saved-badge">● Saved</span>
                    </div>
                    <div className="editor-body">
                      <div className="line-numbers">
                        {Array.from({ length: Math.max(lineCount, 12) }, (_, i) => (
                          <div key={i}>{i + 1}</div>
                        ))}
                      </div>
                      <textarea
                        className="code-textarea"
                        value={code}
                        onChange={(e) => {
                          setCode(e.target.value);
                          updateCursor(e);
                        }}
                        onClick={updateCursor}
                        onKeyUp={updateCursor}
                        onKeyDown={handleKeyDown}
                        spellCheck={false}
                      />
                    </div>
                    <div className="stdin-box">
                      <label>
                        <span>Custom Input (stdin)</span>
                        <span>{currentLangObj.stdinHint}</span>
                      </label>
                      <textarea
                        value={stdin}
                        onChange={(e) => setStdin(e.target.value)}
                        placeholder="Enter program input (optional)..."
                      />
                    </div>
                  </div>

                  {/* Right: Output + CV Canvas */}
                  <div className="ide-pane">
                    <div className="pane-header">
                      <span>{lang === 'html' ? 'Live Sandbox Preview' : 'Console Output'}</span>
                      <button
                        className="btn btn-sm"
                        style={{ padding: '3px 8px', fontSize: '0.72rem' }}
                        onClick={() => setOutput('')}
                      >
                        <Trash2 size={12} /> Clear
                      </button>
                    </div>

                    {lang === 'html' ? (
                      <iframe
                        className="preview-iframe"
                        title="HTML Live Preview"
                        sandbox="allow-scripts"
                        srcDoc={code}
                      />
                    ) : (
                      <div className="console-output">{output}</div>
                    )}

                    {/* Computer Vision Canvas */}
                    <div className="cv-panel">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <strong style={{ fontSize: '0.8rem' }}>
                          Computer Vision Canvas <span className="badge">{cvCount} Images</span>
                        </strong>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <select
                            className="select-input"
                            style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                            value={cvFilter}
                            onChange={(e) => setCvFilter(e.target.value)}
                          >
                            <option value="none">Original</option>
                            <option value="grayscale">Grayscale</option>
                            <option value="edge">Edge Detect</option>
                            <option value="threshold">Threshold</option>
                            <option value="invert">Invert</option>
                          </select>
                          <label className="btn btn-sm" style={{ cursor: 'pointer', padding: '4px 8px', fontSize: '0.75rem' }}>
                            <Upload size={12} /> Upload Image
                            <input type="file" accept="image/*" hidden onChange={handleImageUpload} />
                          </label>
                          {cvImage && (
                            <button className="btn btn-sm" style={{ padding: '4px 8px', fontSize: '0.75rem' }} onClick={downloadCanvas}>
                              <Download size={12} /> PNG
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="cv-canvas-wrap">
                        {cvImage ? (
                          <canvas ref={canvasRef} />
                        ) : (
                          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            Upload an image above to apply real-time OpenCV-style filters with 1-click HD PNG download.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ide-statusbar">
                  <span>Ln {cursor.ln}, Col {cursor.col} • {currentLangObj.runtime}</span>
                  <span>Ctrl + Enter to run • <strong style={{ color: status === 'Error' ? 'var(--danger)' : 'var(--success)' }}>{status}</strong> ({execMs}ms)</span>
                </div>
              </div>
            </section>

            {/* Platform Overview */}
            <section className="section container">
              <div className="section-eyebrow">Platform Overview</div>
              <h2 className="section-title" style={{ marginBottom: 14 }}>What is VAB-CODE?</h2>
              <p style={{ color: 'var(--text-muted)', maxWidth: 820, marginBottom: 24 }}>
                VAB-CODE is an online coding and computer science learning platform created to make programming
                education accessible and barrier-free. It provides in-browser coding practice across popular
                languages alongside interactive learning tools, algorithm visualizers, and curriculum-aligned
                computer science labs.
              </p>
              <div className="card-grid-3">
                <div className="card">
                  <h3>High-Speed WebAssembly Compilers</h3>
                  <p>Practice Python 3.11, ANSI C99, ISO C++17, Java 17, HTML/CSS/JS, and SQL without desktop installation or remote server dependencies.</p>
                </div>
                <div className="card">
                  <h3>DSA & Algorithm Curriculum</h3>
                  <p>Includes coding challenges covering Linked Lists, Binary Trees, Stacks, Queues, Sorting Algorithms, and interactive visualizers.</p>
                </div>
                <div className="card">
                  <h3>Zero-Data Logging & Privacy First</h3>
                  <p>Your academic code remains 100% private on your device using browser localStorage. Export printable Lab Record PDFs effortlessly.</p>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section className="section container">
              <h2 className="section-title" style={{ marginBottom: 18 }}>Frequently Asked Questions (FAQ)</h2>
              {FAQS.map((f, i) => (
                <div className="faq-item" key={f.q}>
                  <button className="faq-btn" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                    <span>{f.q}</span>
                    {openFaq === i ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                  </button>
                  {openFaq === i && <div className="faq-body">{f.a}</div>}
                </div>
              ))}
            </section>
          </>
        )}

        {/* Labs Catalog Page */}
        {page === 'labs' && (
          <section className="section container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">AI & DS Department • Curriculum & Practical Lab Manuals</div>
                <h2 className="section-title">AI & DS Practical Labs Catalog</h2>
              </div>
              <div className="badge-row">
                <span className="badge badge-accent">Syllabus Completion: {validCompletedCount} / {ALL_LABS.length}</span>
                <span className="badge">Bookmarked: {validBookmarksCount}</span>
              </div>
            </div>

            <div className="filters-bar">
              <span className="badge badge-accent" style={{ padding: '7px 12px', fontSize: '0.82rem' }}>
                Department: AI & DS
              </span>
              <input
                className="search-input"
                placeholder="Search AI & DS labs by title, subject, or language..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select className="select-input" value={semFilter} onChange={(e) => setSemFilter(e.target.value)}>
                <option value="All">All Semesters</option>
                {[1, 2, 3, 4, 5, 6].map((s) => <option key={s} value={String(s)}>Sem {s}</option>)}
              </select>
            </div>

            <div className="card-grid-3">
              {filteredLabs.map((lab) => {
                const isDone = completedLabs.includes(lab.id);
                const isSaved = bookmarks.includes(lab.id);
                return (
                  <div className="card" key={lab.id}>
                    <div className="badge-row" style={{ justifyContent: 'space-between' }}>
                      <div className="badge-row">
                        <span className="badge">{lab.dept} • Sem {lab.sem}</span>
                        <span className={`badge badge-${lab.difficulty.toLowerCase()}`}>{lab.difficulty}</span>
                      </div>
                      <button
                        className="btn btn-icon"
                        style={{ padding: 4, border: 'none', background: 'transparent' }}
                        onClick={() =>
                          setBookmarks((b) => (isSaved ? b.filter((x) => x !== lab.id) : [...b, lab.id]))
                        }
                        title="Bookmark lab"
                      >
                        <Bookmark size={15} color={isSaved ? 'var(--accent-2)' : 'var(--text-dim)'} fill={isSaved ? 'var(--accent-2)' : 'none'} />
                      </button>
                    </div>
                    <h3>{lab.title}</h3>
                    <p>{lab.aim}</p>
                    <div className="badge-row">
                      <span className="badge">⏱ {lab.time}</span>
                      <span className="badge">⚡ {lab.lang.toUpperCase()}</span>
                      {lab.visualizer && <span className="badge badge-accent">✨ Visualizer</span>}
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 8 }}>
                      <button className="btn btn-sm" style={{ flex: 1 }} onClick={() => setSelectedLab(lab)}>
                        View Details
                      </button>
                      <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => openLabInIde(lab)}>
                        Open in IDE
                      </button>
                      <button
                        className="btn btn-icon btn-sm"
                        onClick={() =>
                          setCompletedLabs((c) => (isDone ? c.filter((x) => x !== lab.id) : [...c, lab.id]))
                        }
                        title="Mark Complete"
                      >
                        <CheckCircle2 size={15} color={isDone ? 'var(--success)' : 'var(--text-dim)'} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Explore Directory */}
        {page === 'explore' && (
          <section className="section container">
            <div className="section-eyebrow">VAB-CODE Complete Directory</div>
            <h2 className="section-title" style={{ marginBottom: 20 }}>All Tools, Simulators & CS Modules</h2>

            <h3 style={{ marginBottom: 12 }}>Interactive Simulators</h3>
            <div className="card-grid-3" style={{ marginBottom: 32 }}>
              {EXPLORE_SIMULATORS.map((s) => (
                <div className="card" key={s.title}>
                  <span className="badge badge-accent" style={{ alignSelf: 'flex-start' }}>{s.badge}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <button className="btn btn-sm" style={{ marginTop: 'auto', alignSelf: 'flex-start' }} onClick={() => setPage(s.action)}>
                    {s.cta}
                  </button>
                </div>
              ))}
            </div>

            <h3 style={{ marginBottom: 12 }}>8 Supported Languages & Runtimes</h3>
            <div className="card-grid-4">
              {EXPLORE_RUNTIMES.map((r) => (
                <div className="card" key={r.name}>
                  <span className="badge" style={{ alignSelf: 'flex-start' }}>{r.tech}</span>
                  <h3>{r.name}</h3>
                  <p>{r.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === 'dsa' && <DsaPlayground />}
        {page === 'microprocessor' && <MicroprocessorSim />}

        {/* Daily Quiz */}
        {page === 'quiz' && (
          <section className="section container" style={{ maxWidth: 760 }}>
            <div className="section-eyebrow">Daily Mind Work & Challenge Arena</div>
            <h2 className="section-title" style={{ marginBottom: 18 }}>CS Output & Concept Quiz</h2>
            <div className="card">
              {!quizDone ? (
                <>
                  <div className="badge-row" style={{ justifyContent: 'space-between' }}>
                    <span className="badge badge-accent">Question {quizIdx + 1} / {DAILY_QUIZ.length}</span>
                    <span className="badge">Score: {quizScore}</span>
                  </div>
                  <h3 style={{ fontSize: '1.15rem', margin: '8px 0' }}>{DAILY_QUIZ[quizIdx].q}</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {DAILY_QUIZ[quizIdx].opts.map((opt, idx) => {
                      const isCorrect = idx === DAILY_QUIZ[quizIdx].ans;
                      const picked = quizChoice === idx;
                      let border = 'var(--border)';
                      if (quizChoice !== null) {
                        if (isCorrect) border = 'var(--success)';
                        else if (picked) border = 'var(--danger)';
                      }
                      return (
                        <button
                          key={opt}
                          className="btn"
                          style={{ justifyContent: 'flex-start', borderColor: border, padding: '12px 14px' }}
                          disabled={quizChoice !== null}
                          onClick={() => {
                            setQuizChoice(idx);
                            if (isCorrect) setQuizScore((s) => s + 1);
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizChoice !== null && (
                    <div style={{ marginTop: 12, padding: 12, borderRadius: 9, background: 'var(--bg-input)', fontSize: '0.88rem' }}>
                      <strong>Explanation:</strong> {DAILY_QUIZ[quizIdx].exp}
                      <div style={{ marginTop: 10 }}>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => {
                            if (quizIdx + 1 < DAILY_QUIZ.length) {
                              setQuizIdx((i) => i + 1);
                              setQuizChoice(null);
                            } else {
                              setQuizDone(true);
                            }
                          }}
                        >
                          {quizIdx + 1 < DAILY_QUIZ.length ? 'Next Question →' : 'View Final Score'}
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <Trophy size={42} color="var(--warning)" />
                  <h3 style={{ fontSize: '1.5rem', margin: '10px 0' }}>You scored {quizScore} / {DAILY_QUIZ.length}!</h3>
                  <p style={{ marginBottom: 16 }}>Great work practicing core computer science fundamentals.</p>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      setQuizIdx(0);
                      setQuizChoice(null);
                      setQuizScore(0);
                      setQuizDone(false);
                    }}
                  >
                    Play Again
                  </button>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {/* Lab Details Modal */}
      {selectedLab && (
        <div className="modal-backdrop" onClick={() => setSelectedLab(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="section-eyebrow">{selectedLab.subject} • Sem {selectedLab.sem}</div>
                <h2 style={{ fontSize: '1.3rem' }}>{selectedLab.title}</h2>
              </div>
              <button className="btn btn-icon" onClick={() => setSelectedLab(null)}><X size={16} /></button>
            </div>
            <p style={{ marginBottom: 12 }}><strong>Aim:</strong> {selectedLab.aim}</p>
            <p style={{ marginBottom: 12 }} className="badge badge-accent">{selectedLab.complexity}</p>
            <h4 style={{ marginBottom: 6 }}>Algorithm</h4>
            <ol style={{ marginLeft: 20, marginBottom: 14, color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              {selectedLab.algorithm.map((s) => <li key={s}>{s}</li>)}
            </ol>
            <h4 style={{ marginBottom: 6 }}>Source Code ({selectedLab.lang.toUpperCase()})</h4>
            <pre className="code-block" style={{ marginBottom: 14 }}>{selectedLab.code}</pre>
            <h4 style={{ marginBottom: 6 }}>Viva Voce Q&A</h4>
            {selectedLab.viva.map((v) => (
              <div key={v.q} style={{ marginBottom: 8, fontSize: '0.86rem' }}>
                <strong>Q:</strong> {v.q}<br />
                <span style={{ color: 'var(--text-muted)' }}><strong>A:</strong> {v.a}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 18 }}>
              <button className="btn" onClick={() => setSelectedLab(null)}>Close</button>
              <button className="btn btn-primary" onClick={() => openLabInIde(selectedLab)}>Open in IDE</button>
            </div>
          </div>
        </div>
      )}

      {/* Lab PDF Modal */}
      {showPdf && (
        <LabPdfModal
          onClose={() => setShowPdf(false)}
          title={activeTitle}
          lang={lang}
          code={code}
          output={output}
        />
      )}

      {/* Toast */}
      {toast && (
        <div
          className="no-print"
          style={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            background: 'var(--bg-card)',
            border: '1px solid var(--accent)',
            color: 'var(--text)',
            padding: '10px 16px',
            borderRadius: 10,
            fontSize: '0.85rem',
            fontWeight: 600,
            boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
            zIndex: 200,
          }}
        >
          ✓ {toast}
        </div>
      )}

      <footer className="footer no-print">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <span>© 2026 VAB-CODE — Client-Side IDE & Engineering Labs</span>
          <span>100% Free • Private • Browser-Only Execution</span>
        </div>
      </footer>
    </div>
  );
}
