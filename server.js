import express from 'express';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';

const app = express();
const port = Number(process.env.EXECUTOR_PORT || 8788);

app.use(express.json({ limit: '1mb' }));

function toMsysPath(filePath) {
  return filePath.replace(/\\/g, '/').replace(/^([A-Za-z]):/, (_match, drive) => `/${drive.toLowerCase()}`);
}

const runtimes = {
  python: {
    command: process.env.PYTHON_EXECUTABLE || 'python',
    args: ['main.py'],
  },
  javascript: {
    command: process.env.NODE_EXECUTABLE || 'node',
    args: ['main.js'],
  },
};

function runProcess(command, args, cwd, input, timeoutMs = 15000) {
  return new Promise((resolve) => {
    const child = spawn(command, args, {
      cwd,
      windowsHide: true,
      env: { ...process.env, PYTHONUNBUFFERED: '1' },
    });
    let stdout = '';
    let stderr = '';
    let finished = false;

    const timer = setTimeout(() => {
      if (finished) return;
      finished = true;
      child.kill();
      resolve({ output: `Execution timed out after ${timeoutMs} ms.`, status: 'Error', ms: timeoutMs });
    }, timeoutMs);

    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString();
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
    });
    child.on('close', (code) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      resolve({
        output: `${stdout}${stderr}`.trim(),
        status: code === 0 ? 'Success' : 'Error',
        ms: 0,
      });
    });
    child.on('error', (error) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      resolve({ output: error.message, status: 'Error', ms: 0 });
    });
    child.stdin.end(input || '');
  });
}

async function execute(language, code, input) {
  const id = crypto.randomUUID();
  const cwd = await fs.mkdtemp(path.join(os.tmpdir(), `virtual-lab-${id}-`));
  try {
    if (language === 'python') {
      await fs.writeFile(path.join(cwd, 'main.py'), code);
      return await runProcess(runtimes.python.command, runtimes.python.args, cwd, input);
    }
    if (language === 'javascript') {
      await fs.writeFile(path.join(cwd, 'main.js'), code);
      return await runProcess(runtimes.javascript.command, runtimes.javascript.args, cwd, input);
    }
    if (language === 'c') {
      await fs.writeFile(path.join(cwd, 'main.c'), code);
      const bash = process.env.MSYS2_BASH || 'C:\\msys64\\usr\\bin\\bash.exe';
      const msysCwd = toMsysPath(cwd);
      const compile = await runProcess(
        bash,
        ['-lc', `cd '${msysCwd}' && export PATH=/ucrt64/bin:$PATH && gcc main.c -o main.exe -std=c99`],
        cwd,
        ''
      );
      if (compile.status === 'Error') return compile;
      return await runProcess(path.join(cwd, 'main.exe'), [], cwd, input);
    }
    if (language === 'cpp') {
      await fs.writeFile(path.join(cwd, 'main.cpp'), code);
      const bash = process.env.MSYS2_BASH || 'C:\\msys64\\usr\\bin\\bash.exe';
      const msysCwd = toMsysPath(cwd);
      const compile = await runProcess(
        bash,
        ['-lc', `cd '${msysCwd}' && export PATH=/ucrt64/bin:$PATH && g++ main.cpp -o main.exe -std=c++17`],
        cwd,
        ''
      );
      if (compile.status === 'Error') return compile;
      return await runProcess(
        bash,
        ['-lc', `cd '${msysCwd}' && export PATH=/ucrt64/bin:$PATH && ./main.exe`],
        cwd,
        input
      );
    }
    if (language === 'java') {
      const classMatch = code.match(/public\s+class\s+([A-Za-z_$][\w$]*)/);
      const className = classMatch ? classMatch[1] : 'Main';
      await fs.writeFile(path.join(cwd, `${className}.java`), code);
      const javaHome = process.env.JAVA_HOME || 'C:\\Program Files\\Microsoft\\jdk-17.0.21.103-hotspot';
      const javac = process.env.JAVAC_EXECUTABLE || path.join(javaHome, 'bin', 'javac.exe');
      const compile = await runProcess(javac, [`${className}.java`], cwd, '');
      if (compile.status === 'Error') return compile;
      return await runProcess(process.env.JAVA_EXECUTABLE || path.join(javaHome, 'bin', 'java.exe'), [className], cwd, input);
    }
    return { output: `Execution is not configured for ${language}.`, status: 'Error', ms: 0 };
  } finally {
    await fs.rm(cwd, { recursive: true, force: true });
  }
}

app.post('/api/run', async (req, res) => {
  const { language, code, input = '' } = req.body || {};
  const supported = new Set(['python', 'javascript', 'c', 'cpp', 'java']);
  if (!supported.has(language) || typeof code !== 'string') {
    return res.status(400).json({ output: 'Unsupported language or invalid code.', status: 'Error', ms: 0 });
  }
  const result = await execute(language, code, input);
  res.json(result);
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, '127.0.0.1', () => {
  console.log(`Virtual Lab executor listening on http://127.0.0.1:${port}`);
});
