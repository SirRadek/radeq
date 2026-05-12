import { spawn } from 'node:child_process';
import { copyFileSync, existsSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const configPath = resolve(process.cwd(), 'wrangler.toml');
const exampleConfigPath = resolve(process.cwd(), 'wrangler.example.toml');
let createdTemporaryConfig = false;

if (!existsSync(configPath)) {
  copyFileSync(exampleConfigPath, configPath);
  createdTemporaryConfig = true;
}

function cleanup() {
  if (createdTemporaryConfig && existsSync(configPath)) {
    rmSync(configPath);
  }
}

const wranglerArgs = [
  'wrangler@4.90.1',
  'pages',
  'dev',
  './dist',
  '--persist-to',
  './.wrangler/state/leads-test',
  '--port',
  '8788',
  '--compatibility-date',
  '2026-05-10',
  '--show-interactive-dev-session=false',
];

const command = process.platform === 'win32' ? 'cmd.exe' : 'npx';
const commandArgs = process.platform === 'win32' ? ['/d', '/s', '/c', 'npx.cmd', ...wranglerArgs] : wranglerArgs;
let wrangler;

try {
  wrangler = spawn(
    command,
    commandArgs,
    {
      stdio: 'inherit',
      shell: false,
    },
  );
} catch (error) {
  cleanup();
  throw error;
}

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    wrangler.kill(signal);
  });
}

wrangler.on('error', (error) => {
  cleanup();
  console.error(error);
  process.exit(1);
});

wrangler.on('exit', (code, signal) => {
  cleanup();

  if (signal) {
    process.exit(signal === 'SIGINT' ? 130 : 1);
  }

  process.exit(code ?? 0);
});

process.on('exit', cleanup);
