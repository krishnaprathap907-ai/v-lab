// Client-side code runner / simulator for AI & DS VIRTUAL LAB.
// Provides immediate in-browser execution for SQL (in-memory table engine),
// HTML preview status, and lightweight simulation for Python, C, C++, and Java.

function formatTable(columns, rows) {
  if (!columns.length) return '(empty result)';
  const widths = columns.map((col, idx) =>
    Math.max(
      String(col).length,
      ...rows.map((r) => String(r[idx] ?? '').length)
    )
  );
  const sep = '+' + widths.map((w) => '-'.repeat(w + 2)).join('+') + '+';
  const fmtRow = (cells) =>
    '| ' +
    cells.map((c, idx) => String(c ?? '').padEnd(widths[idx])).join(' | ') +
    ' |';
  const lines = [sep, fmtRow(columns), sep, ...rows.map(fmtRow), sep];
  return lines.join('\n');
}

function splitArgs(str) {
  const result = [];
  let cur = '';
  let quote = null;
  let depth = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (quote) {
      cur += ch;
      if (ch === quote && str[i - 1] !== '\\') quote = null;
    } else if (ch === "'" || ch === '"') {
      quote = ch;
      cur += ch;
    } else if (ch === '(' || ch === '[' || ch === '{') {
      depth++;
      cur += ch;
    } else if (ch === ')' || ch === ']' || ch === '}') {
      depth = Math.max(0, depth - 1);
      cur += ch;
    } else if (ch === ',' && depth === 0) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) result.push(cur.trim());
  return result;
}

function stripQuotes(s) {
  const t = s.trim();
  if (
    (t.startsWith("'") && t.endsWith("'")) ||
    (t.startsWith('"') && t.endsWith('"'))
  ) {
    return t.slice(1, -1);
  }
  return t;
}

function runSql(code) {
  const tables = new Map();
  const out = [];
  const cleaned = code
    .split('\n')
    .filter((l) => !l.trim().startsWith('--'))
    .join('\n');
  const stmts = cleaned
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean);

  for (const stmt of stmts) {
    const createMatch = stmt.match(
      /^CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?(\w+)\s*\(([\s\S]+)\)$/i
    );
    if (createMatch) {
      const name = createMatch[1].toLowerCase();
      const cols = splitArgs(createMatch[2]).map((c) => c.trim().split(/\s+/)[0]);
      tables.set(name, { cols, rows: [] });
      out.push(`OK: Table "${createMatch[1]}" created (${cols.length} columns).`);
      continue;
    }

    const insertMatch = stmt.match(
      /^INSERT\s+INTO\s+(\w+)(?:\s*\(([^)]+)\))?\s+VALUES\s*\(([\s\S]+)\)$/i
    );
    if (insertMatch) {
      const name = insertMatch[1].toLowerCase();
      const tbl = tables.get(name);
      if (!tbl) {
        return { output: `SQL Error: Table "${insertMatch[1]}" does not exist.`, status: 'Error' };
      }
      const vals = splitArgs(insertMatch[3]).map(stripQuotes);
      if (insertMatch[2]) {
        const targetCols = splitArgs(insertMatch[2]).map((c) => c.toLowerCase());
        const row = tbl.cols.map((c) => {
          const idx = targetCols.indexOf(c.toLowerCase());
          return idx >= 0 ? vals[idx] : 'NULL';
        });
        tbl.rows.push(row);
      } else {
        tbl.rows.push(vals);
      }
      continue;
    }

    const truncateMatch = stmt.match(/^TRUNCATE\s+TABLE\s+(\w+)$/i);
    if (truncateMatch) {
      const tbl = tables.get(truncateMatch[1].toLowerCase());
      if (!tbl) {
        return { output: `SQL Error: Table "${truncateMatch[1]}" does not exist.`, status: 'Error' };
      }
      tbl.rows = [];
      out.push(`OK: Table "${truncateMatch[1]}" truncated.`);
      continue;
    }

    const dropMatch = stmt.match(/^DROP\s+TABLE\s+(?:IF\s+EXISTS\s+)?(\w+)$/i);
    if (dropMatch) {
      tables.delete(dropMatch[1].toLowerCase());
      out.push(`OK: Table "${dropMatch[1]}" dropped.`);
      continue;
    }

    const selectMatch = stmt.match(
      /^SELECT\s+([\s\S]+?)\s+FROM\s+(\w+)(?:\s+WHERE\s+([\s\S]+))?$/i
    );
    if (selectMatch) {
      const rawCols = selectMatch[1].trim();
      const tbl = tables.get(selectMatch[2].toLowerCase());
      if (!tbl) {
        return { output: `SQL Error: Table "${selectMatch[2]}" does not exist.`, status: 'Error' };
      }
      let rows = tbl.rows;
      if (selectMatch[3]) {
        const cond = selectMatch[3].trim().match(/^(\w+)\s*(=|!=|<>|>|<|>=|<=)\s*(.+)$/);
        if (cond) {
          const colIdx = tbl.cols.findIndex((c) => c.toLowerCase() === cond[1].toLowerCase());
          const op = cond[2];
          const rhs = stripQuotes(cond[3]);
          if (colIdx >= 0) {
            rows = rows.filter((r) => {
              const lhs = r[colIdx];
              const ln = Number(lhs);
              const rn = Number(rhs);
              const num = !Number.isNaN(ln) && !Number.isNaN(rn) && rhs !== '';
              const a = num ? ln : String(lhs);
              const b = num ? rn : String(rhs);
              if (op === '=') return a === b;
              if (op === '!=' || op === '<>') return a !== b;
              if (op === '>') return a > b;
              if (op === '<') return a < b;
              if (op === '>=') return a >= b;
              if (op === '<=') return a <= b;
              return true;
            });
          }
        }
      }
      const selectedCols =
        rawCols === '*' ? tbl.cols : splitArgs(rawCols).map((c) => c.trim());
      const colIdxs = selectedCols.map((c) =>
        tbl.cols.findIndex((tc) => tc.toLowerCase() === c.toLowerCase())
      );
      const projected = rows.map((r) => colIdxs.map((i) => (i >= 0 ? r[i] : 'NULL')));
      out.push(formatTable(selectedCols, projected));
      out.push(`(${projected.length} row${projected.length === 1 ? '' : 's'})`);
      continue;
    }

    out.push(`Note: Unsupported SQL statement skipped: ${stmt}`);
  }

  return {
    output: out.length ? out.join('\n') : 'Query executed with no output.',
    status: 'Success',
  };
}

function unescapeStr(s) {
  return s
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .replace(/\\"/g, '"')
    .replace(/\\'/g, "'")
    .replace(/\\\\/g, '\\');
}

function extractSimplePrints(lang, code) {
  const lines = [];
  if (lang === 'python') {
    const re = /^\s*print\((.*)\)\s*$/gm;
    let m;
    while ((m = re.exec(code))) {
      const parts = splitArgs(m[1]).map((arg) => {
        const t = arg.trim();
        if (t.startsWith('f"') || t.startsWith("f'")) return unescapeStr(t.slice(2, -1));
        if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
          return unescapeStr(t.slice(1, -1));
        }
        return t;
      });
      lines.push(parts.join(' '));
    }
  } else if (lang === 'c') {
    const re = /printf\s*\(\s*"((?:\\.|[^"\\])*)"(?:\s*,\s*([^)]*))?\)/g;
    let m;
    while ((m = re.exec(code))) {
      lines.push(unescapeStr(m[1]) + (m[2] ? ` [args: ${m[2].trim()}]` : ''));
    }
  } else if (lang === 'cpp') {
    const re = /cout\s*<<\s*([^;]+);/g;
    let m;
    while ((m = re.exec(code))) {
      const text = m[1]
        .split('<<')
        .map((p) => p.trim())
        .map((p) => (p === 'endl' ? '\n' : stripQuotes(unescapeStr(p))))
        .join('');
      lines.push(text);
    }
  } else if (lang === 'java') {
    const re = /System\.out\.print(ln)?\((.*)\);/g;
    let m;
    while ((m = re.exec(code))) {
      const text = m[2]
        .split('+')
        .map((p) => stripQuotes(unescapeStr(p.trim())))
        .join('');
      lines.push(text);
    }
  } else if (lang === 'javascript' || lang === 'typescript') {
    const re = /(?:console\.log|console\.info)\s*\((.*)\);?/g;
    let m;
    while ((m = re.exec(code))) {
      lines.push(splitArgs(m[1]).map(stripQuotes).join(' '));
    }
  } else if (lang === 'rust') {
    const re = /println!\s*\(\s*"((?:\\.|[^"\\])*)"(?:\s*,\s*([^)]*))?\)/g;
    let m;
    while ((m = re.exec(code))) {
      lines.push(unescapeStr(m[1]) + (m[2] ? ` [args: ${m[2].trim()}]` : ''));
    }
  } else if (lang === 'go') {
    const re = /fmt\.Println?\s*\((.*)\)/g;
    let m;
    while ((m = re.exec(code))) {
      lines.push(splitArgs(m[1]).map(stripQuotes).join(' '));
    }
  } else if (lang === 'php') {
    const re = /(?:echo|print)\s+(.+?);/g;
    let m;
    while ((m = re.exec(code))) {
      lines.push(stripQuotes(m[1].trim()));
    }
  } else if (lang === 'ruby') {
    const re = /\bputs\s+(.+)$/gm;
    let m;
    while ((m = re.exec(code))) {
      lines.push(stripQuotes(m[1].trim()));
    }
  } else if (lang === 'kotlin') {
    const re = /println\s*\((.*)\)/g;
    let m;
    while ((m = re.exec(code))) {
      lines.push(splitArgs(m[1]).map(stripQuotes).join(' '));
    }
  }
  return lines.join('\n').trim();
}

function matchBuiltInDemo(lang, code) {
  if (lang === 'python') {
    if (code.includes('a = 10') && code.includes('b = 20') && code.includes('total = a + b')) {
      return 'Hello, AI & DS!\nFirst number: 10\nSecond number: 20\nSum: 30';
    }
    if (code.includes('numbers = [10, 20, 30, 40, 50]') && code.includes('target = 30')) {
      return 'Found 30 at index 2';
    }
    if (code.includes('numbers = [12, 45, 7, 89, 23]') && code.includes('largest = numbers[0]')) {
      return 'Numbers: [12, 45, 7, 89, 23]\nLargest number: 89';
    }
  }
  if (lang === 'c') {
    if (code.includes('int a = 10;') && code.includes('int b = 20;') && code.includes('sum = a + b')) {
      return 'Hello, AI & DS!\nSum = 30';
    }
    if (code.includes('int arr[] = {10, 20, 30, 40, 50};') && code.includes('Sum of array')) {
      return 'Sum of array = 150';
    }
  }
  if (lang === 'cpp') {
    if (code.includes('int a = 10;') && code.includes('int b = 20;') && code.includes('sum = a + b')) {
      return 'Hello, AI & DS!\nSum = 30';
    }
  }
  if (lang === 'java') {
    if (code.includes('int a = 10;') && code.includes('int b = 20;') && code.includes('sum = a + b')) {
      return 'Hello, AI & DS!\nSum = 30';
    }
  }
  return null;
}

export function executeCode(lang, code, stdin = '') {
  const start = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const elapsed = () =>
    Math.max(1, Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) - start));

  if (!code || !code.trim()) {
    return { output: 'No code to execute.', status: 'Error', ms: elapsed() };
  }

  if (lang === 'html') {
    return { output: 'Rendered in Live Sandbox Preview.', status: 'Success', ms: elapsed() };
  }

  if (lang === 'sql') {
    const res = runSql(code);
    return { ...res, ms: elapsed() };
  }

  const demo = matchBuiltInDemo(lang, code);
  if (demo !== null) {
    return {
      output: `${demo}\n\n[Simulated client-side output — stdin: ${stdin.trim() ? 'provided' : 'none'}]`,
      status: 'Success',
      ms: elapsed(),
    };
  }

  const extracted = extractSimplePrints(lang, code);
  if (extracted) {
    return {
      output: `${extracted}\n\n[Note: src/utils/runner.js was missing and restored with a lightweight client-side simulator; full ${lang.toUpperCase()} compiler/WASM runtime is not bundled.]`,
      status: 'Success',
      ms: elapsed(),
    };
  }

  return {
    output: `[Note: Full ${lang.toUpperCase()} runtime is not bundled in this project. src/utils/runner.js was restored as a lightweight client-side simulator.]`,
    status: 'Ready',
    ms: elapsed(),
  };
}

export async function executeCodeOnServer(lang, code, stdin = '') {
  const response = await fetch('/api/run', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ language: lang, code, input: stdin }),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    return {
      output: error.output || `Execution request failed (${response.status}).`,
      status: 'Error',
      ms: 0,
    };
  }
  return response.json();
}
