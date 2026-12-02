import { execSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';

const PY = '/Users/yash/Library/Application Support/pipx/venvs/graphifyy/bin/python';
const sh = (cmd) => execSync(cmd, { shell: '/bin/bash', cwd: process.cwd() }).toString().trim();

// Verify import
sh(`"${PY}" -c "import graphify; print('graphify import OK')"`);
console.log('graphify import OK');

mkdirSync('graphify-out', { recursive: true });
writeFileSync('graphify-out/.graphify_python', PY);
writeFileSync('graphify-out/.graphify_root', process.cwd());
console.log('interpreter:', sh('cat graphify-out/.graphify_python'));
console.log('scan root:  ', sh('cat graphify-out/.graphify_root'));
