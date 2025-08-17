// check-rules.js
// Verifica el cumplimiento de DEVELOPMENT_RULES.md y archivos clave

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const files = [
  'DEVELOPMENT_RULES.md',
  'FUNCIONES.md',
  'OBJETIVOS.md',
  'CHANGELOG.md',
  'README.md'
];

function fileExists(file) {
  return fs.existsSync(path.join(root, file));
}

function readFile(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function checkDevelopmentRules() {
  let ok = true;
  for (const file of files) {
    if (!fileExists(file)) {
      console.error(`❌ Falta el archivo obligatorio: ${file}`);
      ok = false;
    }
  }
  // Validaciones básicas de contenido
  const rules = readFile('DEVELOPMENT_RULES.md');
  if (!rules.includes('Lectura obligatoria')) {
    console.error('❌ DEVELOPMENT_RULES.md no contiene la sección de lectura obligatoria');
    ok = false;
  }
  // Validar que FUNCIONES.md y OBJETIVOS.md no tengan funciones/objetivos duplicados
  const funciones = readFile('FUNCIONES.md');
  const objetivos = readFile('OBJETIVOS.md');
  if (/\b(autoCommit|autoRelease|autoUpdate)\b/.test(objetivos)) {
    console.error('❌ Hay funciones estables en OBJETIVOS.md, deben estar solo en FUNCIONES.md');
    ok = false;
  }
  if (/updater automático Jasnah.Leader/.test(objetivos)) {
    console.error('❌ El updater automático debe estar solo en FUNCIONES.md');
    ok = false;
  }
  // Validar convención de commits en CHANGELOG.md
  const changelog = readFile('CHANGELOG.md');
  if (!/^(feat|fix|refactor|chore)/m.test(changelog)) {
    console.error('❌ CHANGELOG.md no sigue la convención de commits');
    ok = false;
  }
  // Validar que README.md tenga la estructura de control
  const readme = readFile('README.md');
  if (!readme.includes('Estructura de control')) {
    console.error('❌ README.md no tiene la sección de estructura de control');
    ok = false;
  }
  if (ok) {
    console.log('✅ Todas las reglas de desarrollo se cumplen.');
  }
  return ok;
}

if (!checkDevelopmentRules()) {
  process.exit(1);
}
