// Arma lo que publica win.leobatto.com a partir de un único LeobattoTool.ps1.
// Cada ruta entrega el mismo script con otro valor inicial de parámetro, como hacía el sitio anterior.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';

const source = readFileSync('LeobattoTool.ps1', 'utf8');
const versionMatch = source.match(/\$script:ToolVersion = '([^']+)'/);
const version = versionMatch ? versionMatch[1] : 'desconocida';

function replaceDefault(text, from, to) {
  const head = text.slice(0, 2000); // sólo dentro del bloque param() inicial
  if (!head.includes(from)) throw new Error(`No se encontró "${from}" en el bloque param() de LeobattoTool.ps1`);
  return text.replace(from, to);
}

const profile = (name) => (text) => replaceDefault(text, "$Profile = 'Leobatto'", `$Profile = '${name}'`);
const variants = {
  'LeobattoTool.ps1': (text) => text,
  'default.ps1': profile('Default'),
  'diagnostico.ps1': profile('Diagnostico'),
  'mantenimiento.ps1': profile('Mantenimiento'),
  'gui.ps1': (text) => replaceDefault(text, '[bool]$UseGui = $false', '[bool]$UseGui = $true'),
};

rmSync('public', { recursive: true, force: true });
mkdirSync('public');
const lines = [`Leobatto Windows Tool ${version}`, ''];
for (const [file, transform] of Object.entries(variants)) {
  const output = transform(source);
  writeFileSync(`public/${file}`, output, 'utf8');
  const hash = createHash('sha256').update(output, 'utf8').digest('hex');
  lines.push(`${file}  sha256 ${hash}`);
}
writeFileSync('public/version.txt', lines.join('\n') + '\n', 'utf8');
console.log(lines.join('\n'));
