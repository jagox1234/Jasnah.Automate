// updater.js
// Actualiza automáticamente la extensión Jasnah.Leader desde GitHub

const fs = require('fs');
const https = require('https');
const path = require('path');


const configPath = path.join(__dirname, 'config.json');
const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';


function getLatestRelease(repo, callback) {
  const options = {
    hostname: 'api.github.com',
    path: `/repos/${repo}/releases/latest`,
    headers: {
      'User-Agent': 'Jasnah-Leader-Updater',
      ...(GITHUB_TOKEN ? { 'Authorization': `token ${GITHUB_TOKEN}` } : {})
    }
  };
  https.get(options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      if (res.statusCode === 200) {
        callback(null, JSON.parse(data));
      } else {
        callback(new Error(`No se pudo obtener la release. Status: ${res.statusCode}`));
      }
    });
  }).on('error', err => callback(err));
}


function updateIfNeeded() {
  getLatestRelease(config.repo, (err, release) => {
    if (err && err.message.includes('Status: 404')) {
      // No existe ninguna release, crear la primera automáticamente
  const initialVersion = config.currentVersion;
      console.log('No existe ninguna release. Creando la primera automáticamente...');
      // Auto-commit y push
      const { execSync } = require('child_process');
      try {
        execSync('git add .', { cwd: path.resolve(__dirname, '..'), stdio: 'inherit' });
        execSync(`git commit -m "chore(jasnah-leader): release inicial v${initialVersion}"`, { cwd: path.resolve(__dirname, '..'), stdio: 'inherit' });
        execSync('git push origin main', { cwd: path.resolve(__dirname, '..'), stdio: 'inherit' });
        console.log('Auto-commit y push realizados correctamente.');
      } catch (e) {
        console.error('Error en auto-commit/push:', e);
      }
      // Crear release inicial
      const { autoReleaseOnObjective } = require('./auto-release');
      autoReleaseOnObjective('Release inicial automática de la extensión Jasnah.Leader', initialVersion);
      return;
    }
    if (err) return console.error('Error al buscar release:', err);
  // Always use config.currentVersion for release/tag logic
  const latestVersion = config.currentVersion;
  if (release.tag_name.replace(/^v/, '') !== latestVersion) {
      console.log(`Actualizando a versión ${latestVersion}...`);
      // Aquí iría la lógica de descarga e instalación
      config.currentVersion = latestVersion;
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
      // Log de actualización
      fs.appendFileSync(path.join(__dirname, 'update.log'), `Actualizado a ${latestVersion} el ${new Date().toISOString()}\n`);

      // Auto-commit y push
      const { execSync } = require('child_process');
      try {
        execSync('git add .', { cwd: path.resolve(__dirname, '..'), stdio: 'inherit' });
        execSync(`git commit -m "chore(jasnah-leader): actualización automática a v${latestVersion}"`, { cwd: path.resolve(__dirname, '..'), stdio: 'inherit' });
        execSync('git push origin main', { cwd: path.resolve(__dirname, '..'), stdio: 'inherit' });
        console.log('Auto-commit y push realizados correctamente.');
      } catch (e) {
        console.error('Error en auto-commit/push:', e);
      }

      // Auto-release en GitHub al cumplir objetivo de actualización
      const { autoReleaseOnObjective } = require('./auto-release');
      autoReleaseOnObjective('Actualización automática de la extensión Jasnah.Leader', latestVersion);
    } else {
      console.log('La extensión ya está actualizada.');
    }
  });
}

updateIfNeeded();
