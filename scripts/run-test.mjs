import { spawn } from 'node:child_process';

const args = process.argv.slice(2);
const filterIndex = args.indexOf('--filter');
const filter = filterIndex >= 0 ? args[filterIndex + 1] : undefined;

const remainingArgs = [...args];
if (filterIndex >= 0) {
  remainingArgs.splice(filterIndex, 2);
}

const command = filter
  ? ['run', '--filter', filter, 'test', ...remainingArgs]
  : ['x', 'vitest', 'run', ...remainingArgs];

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
