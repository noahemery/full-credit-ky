// Stop hook: blocks Claude from finishing while the engine tests fail. Exit 2 sends stderr back to Claude.
const { spawnSync } = require('child_process');
const path = require('path');
const root = process.env.CLAUDE_PROJECT_DIR || path.resolve(__dirname, '..', '..');
const r = spawnSync(process.execPath, [path.join(root, 'test.js')], { cwd: root, encoding: 'utf8' });
if (r.status !== 0) {
  const tail = ((r.stdout || '') + (r.stderr || '')).trim().split('\n').slice(-15).join('\n');
  process.stderr.write('node test.js is failing. Fix it before finishing, and do not edit calc.js math to make it pass.\n' + tail + '\n');
  process.exit(2);
}
process.exit(0);