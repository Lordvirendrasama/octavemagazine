import { spawn } from 'node:child_process';

const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

const procs = [
  spawn(npmCmd, ['run', 'dev:frontend'], { stdio: 'inherit' }),
  spawn(npmCmd, ['run', 'dev:backend'], { stdio: 'inherit' }),
];

const shutdown = () => {
  for (const p of procs) p.kill();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
