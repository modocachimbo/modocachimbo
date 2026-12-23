// Valida el texto de una teoría y lo guarda en el repositorio.
// Uso: node armar.js <repo> <curso> <codigo> "<Título>" <texto.txt> [ciclo tema]     (ej.: 2027-I 02)
//      Con --revisar al final solo valida, no escribe nada.
const fs = require('fs'), path = require('path');
const args = process.argv.slice(2), soloRevisa = args.includes('--revisar');
const [repo, curso, codigo, titulo, archivo, ciclo, tema] = args.filter(a => a !== '--revisar');
if (!archivo) { console.log('Uso: node armar.js <repo> <curso> <codigo> "<Título>" <texto.txt> [ciclo tema] [--revisar]'); process.exit(1); }
if (!/^[a-z0-9-]+$/.test(codigo)) { console.log('El código va en minúsculas, números y guiones: ' + codigo); process.exit(1); }
if (!fs.existsSync(path.join(repo, curso, 'libros'))) { console.log('No existe el curso «' + curso + '» en ' + repo); process.exit(1); }
global.window = {};
require(path.resolve(repo, 'assets/teoria.js'));
const texto = fs.readFileSync(archivo, 'utf8').replace(/\r/g, '').trim() + '\n';
const r = window.MCTeoria.parsear(texto), claves = {};
console.log(r.partes.length + ' partes · ' + r.errores.length + ' errores');
r.errores.forEach(e => console.log('  ERROR ' + e));
r.partes.forEach((p, i) => {
  const q = p.bloques.filter(b => b.tipo === 'check'), n = v => q.filter(b => (b.nivel || '') === v).length;
  q.forEach(b => { claves[b.correcta] = (claves[b.correcta] || 0) + 1; });
  const avisos = [];
  const vf = p.bloques.filter(b => b.tipo === 'vf').reduce((t, b) => t + b.items.length, 0), basicas = n('') + vf + (p.enganche ? 1 : 0);   // cada V/F cuenta como básica
  if (basicas < 3) avisos.push('pocas preguntas básicas');
  if (n('intermedio') < 2) avisos.push('faltan intermedias');
  if (n('avanzado') < 2) avisos.push('faltan avanzadas');
  console.log('  ' + (i + 1) + '. ' + p.titulo + ' · ' + p.bloques.length + ' bloques · preguntas ' + basicas + '/' + n('intermedio') + '/' + n('avanzado') + (avisos.length ? ' · AVISO: ' + avisos.join(', ') : ''));
});
console.log('  Claves: ' + Object.keys(claves).sort().map(k => 'ABCDE'[k] + '=' + claves[k]).join(' '));
if (r.errores.length) process.exit(1);
if (soloRevisa) process.exit(0);

const dir = path.join(repo, curso, 'teoria'), hoy = new Date().toISOString();
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, codigo + '.json'), JSON.stringify({ version: 1, codigo, curso, titulo, partes: r.partes.length, actualizado: hoy, texto }, null, 2) + '\n');
const fi = path.join(dir, 'index.json'), lista = fs.existsSync(fi) ? JSON.parse(fs.readFileSync(fi, 'utf8')) : [];
const ficha = { codigo, titulo, partes: r.partes.length, actualizado: hoy }, k = lista.findIndex(x => x.codigo === codigo);
if (k < 0) lista.push(ficha); else lista[k] = ficha;
fs.writeFileSync(fi, JSON.stringify(lista, null, 2) + '\n');
console.log('Guardado: ' + curso + '/teoria/' + codigo + '.json');

if (ciclo && tema) {   // enlaza el tema en Libros sin tocar el resto del archivo
  const fl = path.join(repo, curso, 'libros/data', ciclo + '.json'), s = fs.readFileSync(fl, 'utf8');
  const t = JSON.parse(s).find(x => +x.num === +tema);
  if (!t) { console.log('No encontré el tema ' + tema + ' en ' + fl); process.exit(1); }
  if (t.teoria === codigo) console.log('Ya estaba enlazado en ' + ciclo + ', tema ' + tema);
  else if (t.teoria) { console.log('OJO: el tema ' + tema + ' ya enlaza a «' + t.teoria + '». No lo cambié.'); process.exit(1); }
  else {
    const rx = new RegExp('("num":\\s*' + JSON.stringify(t.num) + ',\\s*"name":\\s*' + JSON.stringify(t.name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ',)(\\s*)');
    const nuevo = s.replace(rx, (_, a, esp) => a + esp + '"teoria": ' + JSON.stringify(codigo) + ',' + esp);
    if (JSON.parse(nuevo).find(x => +x.num === +tema).teoria !== codigo) { console.log('No pude enlazarlo solo; agrega "teoria": "' + codigo + '" a mano en ' + fl); process.exit(1); }
    fs.writeFileSync(fl, nuevo); console.log('Enlazado en ' + curso + ' · ' + ciclo + ' · tema ' + tema + ': ' + t.name);
  }
}
