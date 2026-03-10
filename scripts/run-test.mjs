import { spawn } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const filterIndex = args.indexOf('--filter');
const filter = filterIndex >= 0 ? args[filterIndex + 1] : undefined;

const remainingArgs = [...args];
if (filterIndex >= 0) {
  remainingArgs.splice(filterIndex, 2);
}

function findWorkspacesWithTests() {
  const workspaces = new Set();
  const cwd = process.cwd();

  function hasTestFiles(dirPath) {
    try {
      const entries = readdirSync(dirPath, { recursive: true });
      return entries.some((file) => file.endsWith('.test.ts') || file.endsWith('.test.tsx'));
    } catch {
      return false;
    }
  }

  function getPackageName(workspacePath) {
    try {
      const pkgJson = JSON.parse(readFileSync(join(workspacePath, 'package.json'), 'utf-8'));
      return pkgJson.name;
    } catch {
      return null;
    }
  }

  // Check apps and packages directories
  for (const dir of ['apps', 'packages']) {
    const dirPath = join(cwd, dir);
    try {
      const entries = readdirSync(dirPath);
      for (const entry of entries) {
        const workspacePath = join(dirPath, entry);
        const srcPath = join(workspacePath, 'src');

        // Check if src directory exists and has test files recursively
        if (hasTestFiles(srcPath)) {
          const pkgName = getPackageName(workspacePath);
          if (pkgName) {
            workspaces.add(pkgName);
          }
        }
      }
    } catch {
      // Directory doesn't exist, skip
    }
  }

  return Array.from(workspaces);
}

async function runTests() {
  if (filter) {
    // Run tests in specific workspace
    const command = ['run', '--filter', filter, 'test', ...remainingArgs];
    const child = spawn('bun', command, {
      stdio: 'inherit',
    });

    child.on('error', () => {
      process.exit(1);
    });

    child.on('exit', (code, signal) => {
      if (signal) {
        process.kill(process.pid, signal);
        return;
      }

      process.exit(code ?? 1);
    });
  } else {
    // Find and run tests in all workspaces with test files
    const workspaces = findWorkspacesWithTests();

    if (workspaces.length === 0) {
      console.log('No test files found');
      process.exit(0);
    }

    let exitCode = 0;

    for (const workspace of workspaces) {
      const child = spawn('bun', ['run', '--filter', workspace, 'test', ...remainingArgs], {
        stdio: 'inherit',
      });

      await new Promise((resolve) => {
        child.on('exit', (code) => {
          if (code !== 0) {
            exitCode = code ?? 1;
          }
          resolve();
        });
      });
    }

    process.exit(exitCode);
  }
}

runTests();
