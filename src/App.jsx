import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Play,
  BookOpen,
  Code2,
  RotateCcw,
  Trash2,
  CheckCircle2,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Trophy,
  X,
  ClipboardPaste,
} from 'lucide-react';
import {
  LANGUAGES,
  DSA_STARTERS,
  LAB_SUBJECTS,
  ALL_LABS,
  DAILY_QUIZ,
  FAQS,
} from './data/catalog.js';
import { executeCode, executeCodeOnServer } from './utils/runner.js';
import DsaPlayground from './components/DsaPlayground.jsx';

function explainCodeLine(line, lang) {
  const trimmed = line.trim();
  if (!trimmed) return 'Blank line: separates statements and makes the code easier to read.';

  if (trimmed.startsWith('#') || trimmed.startsWith('//') || trimmed.startsWith('--')) {
    return 'Comment: an explanation for humans; the computer skips this line.';
  }

  if (lang === 'python') {
    if (/^(from .+ import|import )/.test(trimmed)) return 'Import: loads functions or modules needed by the program.';
    if (/^print\s*\(/.test(trimmed)) return 'Print: displays the value or text inside parentheses on the console.';
    if (/^def /.test(trimmed)) return 'Function definition: creates a reusable block of code. The indented lines below belong to it.';
    if (/^(if|elif|for|while|try|except|with|class )/.test(trimmed)) return 'Control-flow statement: runs or repeats the indented block when its condition or setup applies.';
    if (/^else\s*:/.test(trimmed)) return 'Else: runs when the preceding condition is false.';
    if (/^return\b/.test(trimmed)) return 'Return: sends a value back to the code that called the function.';
    if (/^(for|while)\b/.test(trimmed)) return 'Loop: repeats the indented statements while the loop condition or sequence applies.';
  }

  if (lang === 'sql') {
    if (/^CREATE TABLE/.test(trimmed)) return 'CREATE TABLE: defines a table and the columns it will store.';
    if (/^INSERT INTO/.test(trimmed)) return 'INSERT: adds one or more records into the table.';
    if (/^SELECT/.test(trimmed)) return 'SELECT: retrieves and displays data that matches the query.';
    if (/^UPDATE/.test(trimmed)) return 'UPDATE: changes existing rows in a table.';
    if (/^DELETE/.test(trimmed)) return 'DELETE: removes rows that match the condition.';
  }

  if (lang === 'html') {
    if (/^<!DOCTYPE/.test(trimmed)) return 'Document declaration: tells the browser that this is an HTML document.';
    if (/^<html/.test(trimmed)) return 'HTML root: contains all page content.';
    if (/^<(head|body|main|section|div|p|h[1-6])/.test(trimmed)) return 'HTML element: creates a visible or structural part of the page.';
    if (/^<script/.test(trimmed)) return 'Script: starts JavaScript code that can add behavior to the page.';
  }

  if (/^(printf|cout|console\.log|System\.out\.println)\s*\(/.test(trimmed)) {
    return 'Output statement: displays a value or message in the console.';
  }
  if (/^(int|float|double|char|String|var|let|const)\s+/.test(trimmed)) {
    return 'Variable declaration: creates a named value that can be used later in the program.';
  }
  if (/^(public\s+)?(static\s+)?(void|int|float|double|String)\s+\w+\s*\(/.test(trimmed)) {
    return 'Function or method: defines reusable code that may accept inputs and optionally return a result.';
  }
  if (/^(if|else|for|while|switch)\b/.test(trimmed)) {
    return 'Control-flow statement: decides or repeats which block of code should run.';
  }
  if (/[=+\-*/%]\s*/.test(trimmed) && !/[=!<>]=?/.test(trimmed)) {
    return 'Expression or assignment: calculates a value and/or stores it in a variable.';
  }
  if (trimmed.endsWith(';') || trimmed.endsWith('}')) {
    return 'Statement or block ending: completes an instruction or closes a code block.';
  }

  return 'Code statement: performs an instruction. Check its nearby lines for the value or object it uses.';
}

function analyzeCodeExecution(lang, code, status, output) {
  const sourceLines = code.split('\n');
  const explanations = sourceLines
    .map((line, index) => ({
      line: index + 1,
      text: line.trim() || '(blank)',
      meaning: explainCodeLine(line, lang),
    }))
    .filter((item) => item.text !== '(blank)' && item.text !== '');

  const issues = [];
  const combined = `${status} ${output}`;
  if (/SyntaxError|syntax error|unexpected token|unexpected end|parse error/i.test(combined)) {
    issues.push('A syntax error was detected. Check brackets, quotes, colons, commas, and semicolons near the reported line.');
  }
  if (/NameError|undefined variable|not defined/i.test(combined)) {
    issues.push('A name is used before it is declared or is spelled differently from its declaration.');
  }
  if (/IndentationError|indentation/i.test(combined)) {
    issues.push('Python indentation is incorrect. Align statements in the same block with equal spaces and avoid mixing tabs.');
  }
  if (/TypeError/i.test(combined)) {
    issues.push('The operation received a value of the wrong type. Check whether values are strings, numbers, lists, or other types.');
  }
  if (/ZeroDivisionError|division by zero/i.test(combined)) {
    issues.push('The program divides by zero. Add a check that the divisor is not zero before dividing.');
  }

  if (lang === 'python') {
    sourceLines.forEach((line, index) => {
      const trimmed = line.trim();
      if (/^(def |if |elif |else|for |while |try|except|with |class )/.test(trimmed) && !trimmed.endsWith(':')) {
        issues.push(`Line ${index + 1}: add a colon (:) at the end of this Python header.`);
      }
    });
  }

  if (status === 'Error') {
    issues.push('The execution reported an error. Fix the first error shown, then run the code again.');
  }

  return {
    explanations,
    issues: [...new Set(issues)],
    status,
  };
}

export const LAB_FILE_LABELS = {
  python: 'main.py',
  c: 'main.c',
  cpp: 'main.cpp',
  java: 'Main.java',
  html: 'index.html',
  sql: 'query.sql',
};

export function buildLabCode(lab, lang) {
  const base = lab.code || '';
  if (lang === 'python') {
    return `# ${lab.title}\n# Experiment ${lab.expNo} - ${lab.subject} (${lab.courseCode})\n\n${base}\n\nprint("Expected output from the lab manual is shown in the Procedure tab.")\n`;
  }
  if (lang === 'c') {
    return `#include <stdio.h>\n\n/* ${lab.title} - Experiment ${lab.expNo} */\nint main() {\n    printf("DBMS / Programming experiment: ${lab.title}\\n");\n    printf("Run the manual statements and compare with the expected output.\\n");\n    return 0;\n}\n`;
  }
  if (lang === 'cpp') {
    return `#include <iostream>\n\n/* ${lab.title} - Experiment ${lab.expNo} */\nint main() {\n    std::cout << "Experiment ${lab.expNo}: ${lab.title} << std::endl;\n    std::cout << "Write your logic and compare with the expected output." << std::endl;\n    return 0;\n}\n`;
  }
  if (lang === 'java') {
    return `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Experiment ${lab.expNo}: ${lab.title}");\n        System.out.println("Write your logic and compare with the expected output.");\n    }\n}\n`;
  }
  if (lang === 'sql') {
    return `-- ${lab.title}\n-- Experiment ${lab.expNo} - ${lab.subject}\n${base}\n`;
  }
  if (lang === 'html') {
    return `<!DOCTYPE html>\n<html>\n<head>\n  <title>Experiment ${lab.expNo}</title>\n</head>\n<body>\n  <h1>${lab.title}</h1>\n  <p>Use this sandbox to experiment with HTML, CSS, and JavaScript.</p>\n</body>\n</html>\n`;
  }
  return base;
}

const MIN_IDE_LINES = [
  '// Type your own code here and press Run Code.',
  'print("Hello from the AI & DS VIRTUAL LAB IDE")',
];

const QUIZ_KEYS = {
  pre: 'aids_lab_pretest',
  post: 'aids_lab_posttest',
  final: 'aids_lab_final_assessment_v2',
};

function normalizeStored(value) {
  let parsed = null;
  try {
    parsed = value ? JSON.parse(value) : null;
  } catch {
    parsed = null;
  }
  parsed = parsed && typeof parsed === 'object' ? parsed : {};
  return {
    index: Number.isInteger(parsed.index) ? parsed.index : 0,
    answers: Array.isArray(parsed.answers) ? parsed.answers : [],
    score: Number.isFinite(parsed.score) ? parsed.score : 0,
    done: parsed.done === true,
  };
}

function shuffleItems(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function getQuestionsForVisit(questions, storeKey) {
  const count = Math.min(5, questions.length);
  let previousIds = [];
  try {
    previousIds = JSON.parse(sessionStorage.getItem(`${storeKey}_last_set`) || '[]');
  } catch {
    previousIds = [];
  }

  const unusedQuestions = questions.filter((question) => !previousIds.includes(question.q));
  const pool = unusedQuestions.length >= count ? unusedQuestions : questions;
  const selected = shuffleItems(pool).slice(0, count);
  try {
    sessionStorage.setItem(`${storeKey}_last_set`, JSON.stringify(selected.map((question) => question.q)));
  } catch {
    // Keep the selected set for this visit if session storage is unavailable.
  }

  return selected.map((question) => {
    if (!question.opts?.length) return question;
    const options = shuffleItems(question.opts.map((option, index) => ({
      option,
      correct: index === question.ans,
    })));
    return {
      ...question,
      opts: options.map(({ option }) => option),
      ans: options.findIndex(({ correct }) => correct),
    };
  });
}

function LabQuiz({ lab }) {
  const questions = lab.pretest || [];
  const postQuestions = lab.posttest || [];

  return (
    <div className="lab-quiz">
      <LabQuizSet
        title="Pretest"
        questions={questions}
        storeKey={`${QUIZ_KEYS.pre}_${lab.id}`}
        accent="var(--accent)"
      />
      <LabQuizSet
        title="Posttest"
        questions={postQuestions}
        storeKey={`${QUIZ_KEYS.post}_${lab.id}`}
        accent="#1f6b56"
      />
    </div>
  );
}

function LabQuizSet({ title, questions, storeKey, accent, randomizeOnVisit = false, persistAttempt = true }) {
  const quizKey = storeKey;
  const [activeQuestions, setActiveQuestions] = useState(randomizeOnVisit ? [] : questions);
  const visitInitialized = useRef(false);
  const [attempt, setAttempt] = useState(() => {
    if (!persistAttempt) return normalizeStored(null);
    try {
      return normalizeStored(localStorage.getItem(quizKey));
    } catch {
      return normalizeStored(null);
    }
  });

  useEffect(() => {
    if (randomizeOnVisit && !visitInitialized.current) {
      visitInitialized.current = true;
      setActiveQuestions(getQuestionsForVisit(questions, quizKey));
      setAttempt(normalizeStored(null));
    }
  }, [questions, quizKey, randomizeOnVisit]);

  useEffect(() => {
    try {
      if (!persistAttempt) {
        localStorage.removeItem(quizKey);
        return;
      }
      localStorage.removeItem(quizKey);
      localStorage.setItem(quizKey, JSON.stringify(attempt));
    } catch {}
  }, [attempt, quizKey, persistAttempt]);

  if (randomizeOnVisit && !activeQuestions.length) {
    return (
      <div className="card" style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>
        Preparing a new question set…
      </div>
    );
  }

  if (!activeQuestions?.length) {
    return (
      <div className="card" style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>
        <strong>{title}:</strong> No questions provided for this experiment yet.
      </div>
    );
  }

  const total = activeQuestions.length;
  const current = activeQuestions[attempt.index] || activeQuestions[0];
  const answered = attempt.answers[attempt.index];
  const finished = attempt.done;

  const choose = (idx) => {
    if (attempt.answers[attempt.index] !== undefined || attempt.done) return;
    setAttempt((prev) => {
      const answers = [...prev.answers];
      answers[prev.index] = idx;
      return {
        ...prev,
        answers,
        score: prev.score + (idx === current.ans ? 1 : 0),
      };
    });
  };

  const submitFill = (value) => {
    if (answered !== undefined || attempt.done) return;
    const normalized = String(value || '').trim();
    if (!normalized) return;
    setAttempt((prev) => {
      const answers = [...prev.answers];
      answers[prev.index] = normalized;
      const correct = normalized.toLowerCase() === String(current.answer || '').trim().toLowerCase();
      return {
        ...prev,
        answers,
        score: prev.score + (correct ? 1 : 0),
      };
    });
  };

  const next = () => {
    setAttempt((prev) => {
      if (prev.index + 1 < total) return { ...prev, index: prev.index + 1 };
      return { ...prev, done: true };
    });
  };

  const restart = () => {
    setAttempt({ index: 0, answers: [], score: 0, done: false });
  };

  if (finished) {
    return (
      <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
        <Trophy size={34} color={accent} />
        <h4 style={{ margin: '8px 0 4px' }}>{title} complete</h4>
        <p style={{ margin: '0 0 12px', color: 'var(--text-muted)' }}>
          You scored {attempt.score} / {total}
        </p>
        <button className="btn btn-primary btn-sm" onClick={restart}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: '16px', marginBottom: 14 }}>
      <div className="badge-row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
        <span className="badge" style={{ background: accent, color: '#fff', borderColor: 'transparent' }}>
          {title}
        </span>
        <span className="badge">
          Question {attempt.index + 1} / {total} • Score: {attempt.score}
        </span>
      </div>
      <h4 style={{ margin: '0 0 12px' }}>{current.q}</h4>
      {current.type === 'fill' ? (
        <FillBlankQuestion
          key={`${quizKey}-${attempt.index}`}
          question={current}
          answered={answered}
          onSubmit={submitFill}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {current.opts.map((opt, idx) => {
            const isCorrect = idx === current.ans;
            const picked = attempt.answers[attempt.index] === idx;
            let border = 'var(--border)';
            if (answered !== undefined) {
              if (isCorrect) border = 'var(--success)';
              else if (picked) border = 'var(--danger)';
            }
            return (
              <button
                key={opt}
                className="btn"
                style={{
                  justifyContent: 'flex-start',
                  borderColor: border,
                  padding: '10px 12px',
                  textAlign: 'left',
                  whiteSpace: 'normal',
                  overflowWrap: 'anywhere',
                }}
                disabled={answered !== undefined}
                onClick={() => choose(idx)}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}
      {answered !== undefined && (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 10 }}>
            <strong>Explanation:</strong> {current.exp}
          </div>
          {attempt.index + 1 < total ? (
            <button className="btn btn-primary btn-sm" onClick={next}>
              Next Question →
            </button>
          ) : (
            <button className="btn btn-primary btn-sm" onClick={next}>
              See Result
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function FillBlankQuestion({ question, answered, onSubmit }) {
  const [value, setValue] = useState('');
  const correct = answered !== undefined
    && String(answered).trim().toLowerCase() === String(question.answer).trim().toLowerCase();
  return (
    <div>
      <pre className="code-block" style={{ whiteSpace: 'pre-wrap', marginBottom: 10 }}>
        {question.code}
      </pre>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input
          className="search-input"
          style={{ flex: 1 }}
          value={answered !== undefined ? String(answered) : value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onSubmit(value);
          }}
          disabled={answered !== undefined}
          placeholder="Enter the missing value exactly as it appears in the program"
          aria-label="Missing program text"
        />
        <button
          className="btn btn-primary btn-sm"
          onClick={() => onSubmit(value)}
          disabled={answered !== undefined || !value.trim()}
        >
          Check Answer
        </button>
      </div>
      {answered !== undefined && (
        <div style={{ marginTop: 8, color: correct ? 'var(--success)' : 'var(--danger)', fontWeight: 600 }}>
          {correct ? 'Correct' : `Correct answer: ${question.answer}`}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState('editor');

  // Editor state
  const [lang, setLang] = useState('python');
  const [code, setCode] = useState(() => {
    try {
      return localStorage.getItem('aids_lab_code_python') || LANGUAGES[0].starter;
    } catch {
      return LANGUAGES[0].starter;
    }
  });
  const [output, setOutput] = useState(
    'Welcome to SEC VIRTUAL LAB Select a language, write your code, and hit Run.'
  );
  const [codeExplanation, setCodeExplanation] = useState(null);
  const [status, setStatus] = useState('Ready');
  const [execMs, setExecMs] = useState(0);
  const [activeTitle, setActiveTitle] = useState('main.py');
  const [cursor, setCursor] = useState({ ln: 1, col: 1 });
  const [toast, setToast] = useState('');

  // Lab details modal state
  const [selectedLab, setSelectedLab] = useState(null);
  const [labTab, setLabTab] = useState('aim');
  const [labCode, setLabCode] = useState('');
  const [labLang, setLabLang] = useState('python');
  const [labOutput, setLabOutput] = useState('');
  const [labStatus, setLabStatus] = useState('Ready');
  const [labEditorActive, setLabEditorActive] = useState(true);
  const labLineCount = labCode.split('\n').length;

  // Labs state (AI & DS only)
  const [semFilter, setSemFilter] = useState('All');
  const [selectedSubjectCode, setSelectedSubjectCode] = useState(null);
  const [search, setSearch] = useState('');
  const [completedLabs, setCompletedLabs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('aids_lab_completed_labs') || '[]');
    } catch {
      return [];
    }
  });
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('aids_lab_bookmarks') || '[]');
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
    try {
      localStorage.setItem(`aids_lab_code_${lang}`, code);
    } catch {
      // ignore storage errors
    }
  }, [code, lang]);

  useEffect(() => {
    if (!selectedLab) return;
    setLabTab('aim');
    setLabLang(selectedLab.lang);
    setLabCode('');
    setLabOutput('');
    setLabStatus('Ready');
    setLabEditorActive(true);
  }, [selectedLab]);

  useEffect(() => {
    try {
      localStorage.setItem('aids_lab_completed_labs', JSON.stringify(completedLabs));
    } catch {}
  }, [completedLabs]);

  useEffect(() => {
    try {
      localStorage.setItem('aids_lab_bookmarks', JSON.stringify(bookmarks));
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
      saved = localStorage.getItem(`aids_lab_code_${newLang}`);
    } catch {}
    setCode(saved || obj.starter);
    setActiveTitle(obj.file);
    setStatus('Ready');
    setExecMs(0);
  };

  const handleRun = async () => {
    const res = ['html', 'sql'].includes(lang)
      ? executeCode(lang, code, '')
      : await executeCodeOnServer(lang, code, '');
    setOutput(res.output);
    setStatus(res.status);
    setExecMs(res.ms);
    setCodeExplanation(analyzeCodeExecution(lang, code, res.status, res.output));
  };

  const openLabDetails = (lab) => {
    setLabTab('aim');
    setSelectedLab(lab);
  };

  const handleLabRun = async () => {
    const res = ['html', 'sql'].includes(labLang)
      ? executeCode(labLang, labCode, '')
      : await executeCodeOnServer(labLang, labCode, '');
    setLabOutput(res.output);
    setLabStatus(res.status);
  };

  const handleLabKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleLabRun();
    }
  };

  const handleLabClear = () => {
    setLabOutput('');
    setLabStatus('Ready');
  };

  const resetLabCode = () => {
    if (selectedLab) {
      setLabCode(selectedLab.code || '');
      setLabLang(selectedLab.lang);
      setLabOutput('');
      setLabStatus('Ready');
      showToast('Reset to the lab manual code');
    }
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

  const filteredSubjects = useMemo(() => {
    return LAB_SUBJECTS.filter((sub) => {
      if (semFilter !== 'All' && String(sub.sem) !== semFilter) return false;
      if (search && !`${sub.name} ${sub.code}`.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [semFilter, search]);

  const selectedSubject = useMemo(
    () => LAB_SUBJECTS.find((s) => s.code === selectedSubjectCode) || null,
    [selectedSubjectCode]
  );

  const filteredLabs = useMemo(() => {
    return ALL_LABS.filter((lab) => {
      if (selectedSubjectCode && lab.courseCode !== selectedSubjectCode) return false;
      if (semFilter !== 'All' && String(lab.sem) !== semFilter) return false;
      if (
        search &&
        !`${lab.title} ${lab.subject} ${lab.lang} ${lab.expNo ? `ex ${lab.expNo}` : ''}`.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [selectedSubjectCode, semFilter, search]);

  const validBookmarksCount = useMemo(
    () => bookmarks.filter((id) => ALL_LABS.some((l) => l.id === id)).length,
    [bookmarks]
  );

  const lineCount = code.split('\n').length;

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
            <img
              className="brand__anniversary"
              src="/assets/images/25-years.png"
              alt="Celebrating 25 Years – Sengunthar Engineering College"
            />
          </a>

          <div className="hdr-right">
            <nav className="nav-links" aria-label="Main navigation">
              <button className={`nav-link ${page === 'editor' ? 'active' : ''}`} onClick={() => setPage('editor')}>
                <Code2 size={14} /> Editor
              </button>
              <button className={`nav-link ${page === 'labs' ? 'active' : ''}`} onClick={() => setPage('labs')}>
                <BookOpen size={14} /> Labs ({LAB_SUBJECTS.length})
              </button>
              <button className={`nav-link ${page === 'dsa' ? 'active' : ''}`} onClick={() => setPage('dsa')}>
                <Sparkles size={14} /> DSA
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {page === 'editor' && (
          <>
            {/* Hero */}
            <section className="hero container">
              <h1>AI & DS VIRTUAL LAB </h1>
              <p>
                Write, run, and practice code in Python 3.11 WASM, SQLite WASM, C, C++, Java, and
                HTML/CSS/JS directly in your browser with instant client-side execution and zero server setup.
              </p>
              <div className="hero-ctas">
                <a href="#editorSection" className="btn btn-primary">
                  <Play size={15} /> Start Coding Now
                </a>
                <button className="btn" onClick={() => setPage('labs')}>
                  <BookOpen size={15} /> Browse AI & DS Labs ({LAB_SUBJECTS.length})
                </button>
              </div>
              <div className="stats-row">
                <div className="stat-card"><div className="stat-value">{LAB_SUBJECTS.length}</div><div className="stat-label">AI & DS Labs</div></div>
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
                  </div>

                  {/* Right: Output */}
                  <div className="ide-pane ide-pane-right">
                    <div className="pane-header">
                      <span>{lang === 'html' ? 'Live Sandbox Preview' : 'Console Output'}</span>
                      <button
                        className="btn btn-sm"
                        style={{ padding: '3px 8px', fontSize: '0.72rem' }}
                        onClick={() => {
                          setOutput('');
                          setCodeExplanation(null);
                        }}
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
                      <>
                        <div className="console-output">{output}</div>
                        {codeExplanation && (
                          <div className="code-explanation">
                            <div className="code-explanation-title">
                              <BookOpen size={14} /> Code Explanation
                            </div>

                            {codeExplanation.issues.length > 0 && (
                              <div className="code-explanation-errors">
                                <strong>What went wrong & how to fix it</strong>
                                <ul>
                                  {codeExplanation.issues.map((issue, index) => (
                                    <li key={index}>{issue}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            <div className="code-explanation-lines">
                              {codeExplanation.explanations.map((item) => (
                                <div className="code-explanation-row" key={item.line}>
                                  <span className="code-explanation-line">Line {item.line}</span>
                                  <code>{item.text}</code>
                                  <span>{item.meaning}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>

                <div className="ide-statusbar">
                  <span>Ln {cursor.ln}, Col {cursor.col} • {currentLangObj.runtime}</span>
                </div>
              </div>
            </section>

            {/* Platform Overview */}
            <section className="section container">
              <div className="section-eyebrow">Platform Overview</div>
              <h2 className="section-title" style={{ marginBottom: 14 }}>What is Virtual Lab?</h2>
              <p style={{ color: 'var(--text-muted)', maxWidth: 820, marginBottom: 24 }}>
                Virtual Lab is an online coding and computer science learning platform created to make programming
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
                <span className="badge">Bookmarked: {validBookmarksCount}</span>
              </div>
            </div>

            <div className="filters-bar" style={{ gap: 10 }}>
              <span className="badge badge-accent" style={{ padding: '7px 12px', fontSize: '0.82rem' }}>
                Department: AI & DS
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {['All', '1', '2', '3', '4', '5', '6'].map((s) => {
                  const active = semFilter === s;
                  return (
                    <button
                      key={s}
                      className={`btn btn-sm ${active ? 'btn-primary' : ''}`}
                      onClick={() => {
                        setSemFilter(s);
                        setSelectedSubjectCode(null);
                        setSearch('');
                      }}
                    >
                      {s === 'All' ? 'All Semesters' : `Sem ${s}`}
                    </button>
                  );
                })}
              </div>
              <input
                className="search-input"
                placeholder={
                  selectedSubject
                    ? `Search ${selectedSubject.name} experiments...`
                    : 'Search lab subjects by name or code...'
                }
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {!selectedSubject ? (
              filteredSubjects.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '40px 24px', alignItems: 'center' }}>
                  <BookOpen size={36} color="var(--accent)" />
                  <h3>No lab subjects in {semFilter === 'All' ? 'this view' : `Sem ${semFilter}`} yet</h3>
                  <p style={{ maxWidth: 460 }}>
                    Select <strong>Sem 4</strong> to open <strong>Database Management Systems (23CSE402)</strong> and view its experiments.
                  </p>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      setSemFilter('4');
                      setSelectedSubjectCode(null);
                      setSearch('');
                    }}
                  >
                    View Sem 4 Subjects
                  </button>
                </div>
              ) : (
                <div className="card-grid-2">
                  {filteredSubjects.map((sub) => {
                    const subLabs = ALL_LABS.filter((l) => l.courseCode === sub.code);
                    const subDone = subLabs.filter((l) => completedLabs.includes(l.id)).length;
                    return (
                      <div
                        key={sub.code}
                        className="card subject-card"
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          setSelectedSubjectCode(sub.code);
                          setSearch('');
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedSubjectCode(sub.code);
                            setSearch('');
                          }
                        }}
                        style={{
                          cursor: 'pointer',
                          background: 'var(--grad-deep)',
                          color: '#ffffff',
                          border: '1px solid rgba(226, 184, 75, 0.45)',
                          borderLeft: '5px solid #e2b84b',
                        }}
                      >
                        <div className="badge-row" style={{ justifyContent: 'space-between' }}>
                          <div className="badge-row">
                            <span className="badge" style={{ background: '#f6e7b4', color: '#0f3341', borderColor: 'transparent' }}>
                              {sub.dept} • Sem {sub.sem}
                            </span>
                            <span className="badge" style={{ background: 'rgba(255,255,255,0.12)', color: '#f5dc8a', borderColor: 'rgba(240,222,150,0.3)' }}>
                              {sub.code}
                            </span>
                          </div>
                          <span className="badge" style={{ background: 'rgba(255,255,255,0.12)', color: '#ffffff', borderColor: 'rgba(255,255,255,0.22)' }}>
                            {subLabs.length} Experiments
                          </span>
                        </div>
                        <h3 style={{ color: '#f5dc8a', fontSize: '1.28rem' }}>{sub.name}</h3>
                        <p style={{ color: 'rgba(255,255,255,0.86)' }}>{sub.description}</p>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: 10,
                            marginTop: 'auto',
                            paddingTop: 10,
                            borderTop: '1px solid rgba(240, 222, 150, 0.22)',
                          }}
                        >
                          <div style={{ fontSize: '0.8rem', color: 'rgba(240,222,150,0.9)', fontWeight: 600 }}>
                            Completed: {subDone}/{subLabs.length}
                          </div>
                          <span className="btn btn-primary btn-sm">Open Experiments →</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )
            ) : (
              <>
                <div style={{ marginBottom: 14 }}>
                  <button
                    className="btn btn-sm"
                    onClick={() => {
                      setSelectedSubjectCode(null);
                      setSearch('');
                    }}
                  >
                    ← Back to {semFilter === 'All' ? 'All Subjects' : `Sem ${semFilter} Subjects`}
                  </button>
                </div>

                <div
                  className="card"
                  style={{
                    marginBottom: 20,
                    background: 'var(--grad-deep)',
                    color: '#ffffff',
                    border: '1px solid rgba(226, 184, 75, 0.4)',
                    borderLeft: '5px solid #e2b84b',
                  }}
                >
                  <div className="badge-row" style={{ justifyContent: 'space-between' }}>
                    <div className="badge-row">
                      <span className="badge" style={{ background: '#f6e7b4', color: '#0f3341', borderColor: 'transparent' }}>
                        {selectedSubject.dept} • Sem {selectedSubject.sem}
                      </span>
                      <span className="badge" style={{ background: 'rgba(255,255,255,0.12)', color: '#f5dc8a', borderColor: 'rgba(240,222,150,0.3)' }}>
                        {selectedSubject.code}
                      </span>
                    </div>
                    <span className="badge" style={{ background: 'rgba(255,255,255,0.12)', color: '#ffffff', borderColor: 'rgba(255,255,255,0.22)' }}>
                      {filteredLabs.length} Experiments
                    </span>
                  </div>
                  <h3 style={{ color: '#f5dc8a', fontSize: '1.25rem' }}>{selectedSubject.name}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.86)' }}>{selectedSubject.description}</p>
                </div>

                {filteredLabs.length === 0 ? (
                  <div className="card" style={{ textAlign: 'center', padding: '40px 24px', alignItems: 'center' }}>
                    <BookOpen size={36} color="var(--accent)" />
                    <h3>No matching experiments</h3>
                    <p style={{ maxWidth: 460 }}>Try clearing the search query to see all experiments for {selectedSubject.name}.</p>
                    <button className="btn btn-primary btn-sm" onClick={() => setSearch('')}>
                      Clear Search
                    </button>
                  </div>
                ) : (
                  <div className="card-grid-3">
                    {filteredLabs.map((lab) => {
                      const isDone = completedLabs.includes(lab.id);
                      const isSaved = bookmarks.includes(lab.id);
                      return (
                        <div className="card" key={lab.id}>
                          <div className="badge-row" style={{ justifyContent: 'space-between' }}>
                            <div className="badge-row">
                              <span className="badge badge-accent">Ex. {lab.expNo}</span>
                              <span className="badge">{lab.courseCode || lab.dept} • Sem {lab.sem}</span>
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
                          <div className="badge-row">
                            <span className="badge">⏱ {lab.time}</span>
                            <span className="badge">⚡ {lab.lang.toUpperCase()}</span>
                            {lab.visualizer && <span className="badge badge-accent">✨ Visualizer</span>}
                          </div>
                          <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 8 }}>
                            <a
                              className="btn btn-sm"
                              style={{ flex: 1, justifyContent: 'center' }}
                              href={lab.manualPdf || '#'}
                              target="_blank"
                              rel="noreferrer"
                              onContextMenu={(e) => e.preventDefault()}
                            >
                              Open PDF
                            </a>
                            <button className="btn btn-sm" style={{ flex: 1 }} onClick={() => openLabDetails(lab)}>
                              View Menu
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
                )}
              </>
            )}
          </section>
        )}

        {page === 'dsa' && <DsaPlayground />}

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
      {selectedLab && (<div className="lab-workspace-backdrop"><div className="lab-workspace" role="dialog" aria-modal="true" aria-label={`${selectedLab.title} experiment workspace`}>
            <>
                <div className="modal-header">
                  <div>
                    <div className="section-eyebrow">
                      {selectedLab.subject} • Ex. {selectedLab.expNo} • Sem {selectedLab.sem}
                    </div>
                    <h2 style={{ fontSize: 'clamp(1rem, 5vw, 1.25rem)' }}>{selectedLab.title}</h2>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    <a
                      className="btn btn-sm"
                      href={selectedLab.manualPdf || '#'}
                      target="_blank"
                      rel="noreferrer"
                      onContextMenu={(e) => e.preventDefault()}
                    >
                      Open PDF
                    </a>
                    <button className="btn btn-icon" onClick={() => setSelectedLab(null)}>
                      <X size={16} />
                    </button>
                  </div>
                </div>

                <div className="lab-view-layout">
                  <nav className="lab-view-menu" aria-label="Experiment sections">
                    {[
                      ['aim', 'Aim'],
                      ['algorithm', 'Algorithm'],
                      ['procedure', 'Procedure'],
                      ['pretest', 'Pretest'],
                      ['code', 'Program'],
                      ['posttest', 'Posttest'],
                      ['final-assessment', 'Final Assessment'],
                    ].map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={labTab === id}
                        className={`lab-view-menu-item ${labTab === id ? 'active' : ''}`}
                        onClick={() => setLabTab(id)}
                      >
                        {label}
                      </button>
                    ))}
                  </nav>
                  <div className="lab-view-content">

                {labTab === 'aim' && (
                  <div style={{ fontSize: '0.9rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
                      <span className="badge badge-accent">⏱ {selectedLab.time}</span>
                      <span className="badge">⚡ {selectedLab.lang.toUpperCase()}</span>
                      {selectedLab.complexity && <span className="badge">{selectedLab.complexity}</span>}
                    </div>

                    <h4 style={{ marginBottom: 4 }}>Aim</h4>
                    <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>{selectedLab.aim}</p>

                  </div>
                )}

                {labTab === 'algorithm' && (
                  <div style={{ fontSize: '0.9rem' }}>
                    <h4 style={{ marginBottom: 8 }}>Algorithm</h4>
                    <ol style={{ marginLeft: 22, marginBottom: 14, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      {(selectedLab.algorithm || []).map((step, index) => (
                        <li key={`${index}-${step}`} style={{ marginBottom: 8 }}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {labTab === 'procedure' && (
                  <div>
                    <h4 style={{ marginBottom: 6 }}>Procedure</h4>
                    <ol style={{ marginLeft: 20, marginBottom: 14, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      {(selectedLab.procedure || []).map((step, idx) => (
                        <li key={idx} style={{ marginBottom: 6 }}>
                          {step}
                        </li>
                      ))}
                    </ol>

                    {selectedLab.manualImages?.length > 0 && (
                      <>
                        <h4 style={{ marginBottom: 8 }}>Manual Diagrams</h4>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: 12,
                          }}
                        >
                          {selectedLab.manualImages.map((image) => (
                            <img
                              key={image}
                              src={image}
                              alt={`${selectedLab.title} procedure diagram`}
                              style={{
                                width: '100%',
                                maxHeight: 220,
                                objectFit: 'contain',
                                borderRadius: 8,
                                border: '1px solid var(--border)',
                                background: 'var(--bg-card)',
                              }}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {labTab === 'code' && (
                  <div>
                    <h4 style={{ marginBottom: 8 }}>Experiment Program</h4>
                    <pre
                      className="code-block experiment-program"
                      style={{ marginBottom: 16, whiteSpace: 'pre-wrap' }}
                      onCopy={(e) => e.preventDefault()}
                      onContextMenu={(e) => e.preventDefault()}
                    >
                      {selectedLab.code || 'No program was provided for this experiment.'}
                    </pre>
                    <div className="ide-shell lab-ide-shell">
                      <div className="ide-toolbar">
                        <div className="ide-toolbar-group">
                          <select
                            className="select-input"
                            value={labLang}
                            onChange={(e) => setLabLang(e.target.value)}
                          >
                            {LANGUAGES.map((l) => (
                              <option key={l.id} value={l.id}>{l.label}</option>
                            ))}
                          </select>
                        </div>
                        <div className="ide-toolbar-group">
                          <button className="btn btn-sm" onClick={handleLabClear}>
                            <Trash2 size={14} /> Clear
                          </button>
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={handleLabRun}
                            disabled={!labCode.trim()}
                          >
                            <Play size={14} /> Run Code
                          </button>
                        </div>
                      </div>

                      <div className="ide-grid">
                        <div className="ide-pane ide-pane-left">
                          <div className="pane-header">
                            <span className="file-tab">{LAB_FILE_LABELS[labLang] || 'code.txt'}</span>
                            <span className="saved-badge">● Saved</span>
                          </div>
                          <div className="editor-body">
                            <div className="line-numbers">
                              {Array.from({ length: Math.max(labLineCount, 12) }, (_, i) => (
                                <div key={i}>{i + 1}</div>
                              ))}
                            </div>
                            <textarea
                              className="code-textarea lab-code-area"
                              value={labCode}
                              onChange={(e) => setLabCode(e.target.value)}
                              onKeyDown={handleLabKeyDown}
                              spellCheck={false}
                              onCopy={(e) => e.preventDefault()}
                              onCut={(e) => e.preventDefault()}
                              onContextMenu={(e) => e.preventDefault()}
                            />
                          </div>
                        </div>

                        <div className="ide-pane ide-pane-right">
                          <div className="pane-header">
                            <span>{labLang === 'html' ? 'Live Sandbox Preview' : 'Console Output'}</span>
                            <button
                              className="btn btn-sm"
                              style={{ padding: '3px 8px', fontSize: '0.72rem' }}
                              onClick={handleLabClear}
                            >
                              <Trash2 size={12} /> Clear
                            </button>
                          </div>
                          {labCode && labLang === 'html' ? (
                            <iframe
                              className="preview-iframe"
                              title="Lab IDE Live Preview"
                              sandbox="allow-scripts"
                              srcDoc={labCode}
                            />
                          ) : (
                            <>
                              <div className="console-output lab-console">
                                {labOutput || 'Press Run Code (or Ctrl/Cmd + Enter) to execute.'}
                              </div>
                              <div className="lab-status">
                                <span className={labStatus === 'Error' ? 'badge badge-danger' : 'badge badge-accent'}>
                                  {labStatus}
                                </span>
                                <span>Client-side execution</span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {labTab === 'pretest' && (
                  <LabQuizSet
                    title="Pretest"
                    questions={selectedLab.pretest || []}
                    storeKey={`${QUIZ_KEYS.pre}_${selectedLab.id}`}
                    accent="var(--accent)"
                    randomizeOnVisit
                    persistAttempt={false}
                  />
                )}

                {labTab === 'posttest' && (
                  <LabQuizSet
                    title="Posttest"
                    questions={selectedLab.posttest || []}
                    storeKey={`${QUIZ_KEYS.post}_${selectedLab.id}`}
                    accent="#1f6b56"
                    randomizeOnVisit
                    persistAttempt={false}
                  />
                )}

                {labTab === 'final-assessment' && (
                  <LabQuizSet
                    title="Final Assessment"
                    questions={selectedLab.finalAssessment || []}
                    storeKey={`${QUIZ_KEYS.final}_${selectedLab.id}`}
                    accent="var(--navy)"
                  />
                )}

                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 18 }}>
                  <button className="btn" onClick={() => setSelectedLab(null)}>
                    Close
                  </button>
                </div>
              </>
            </div>
          </div>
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
          <span>© 2026 Sengunthar Engineering College Autonomous Virtual Lab</span>
        </div>
      </footer>
    </div>
  );
}
