const fs = require('node:fs');
const path = require('node:path');

const root = fs.realpathSync(__dirname);
const output = path.join(root, 'dist');

if (fs.existsSync(output)) {
  if (fs.realpathSync(output) !== output) throw new Error('Build output must be inside the project');
  fs.rmSync(output, { recursive: true });
}

fs.mkdirSync(output);
fs.cpSync(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true });

function copyPages(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || ['dist', 'assets', 'node_modules'].includes(entry.name)) continue;

    const source = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      copyPages(source);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      const destination = path.join(output, path.relative(root, source));
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.copyFileSync(source, destination);
    }
  }
}

copyPages(root);
