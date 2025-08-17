// auto-release.js
// Crea automáticamente una release en GitHub cuando se cumple un objetivo

const https = require('https');
const fs = require('fs');
const path = require('path');

const configPath = path.join(__dirname, 'config.json');
const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';

function createRelease(repo, tag, name, body, callback) {
  const data = JSON.stringify({
    tag_name: tag,
    name: name,
    body: body,
    draft: false,
    prerelease: false
  });

  const options = {
    hostname: 'api.github.com',
    path: `/repos/${repo}/releases`,
    method: 'POST',
    headers: {
      'User-Agent': 'Jasnah-Leader-AutoRelease',
      'Authorization': `token ${GITHUB_TOKEN}`,
      'Accept': 'application/vnd.github.v3+json',
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(data)
    }
  };

  const req = https.request(options, (res) => {
    let response = '';
    res.on('data', chunk => response += chunk);
    res.on('end', () => {
      if (res.statusCode === 201) {
        callback(null, JSON.parse(response));
      } else {
        callback(new Error(`Error creando release: ${res.statusCode} - ${response}`));
      }
    });
  });

  req.on('error', err => callback(err));
  req.write(data);
  req.end();
}

// Ejemplo de uso: crear una release cuando se cumple un objetivo
function autoReleaseOnObjective(objective, version) {
  const changelog = fs.readFileSync(path.join(__dirname, '../CHANGELOG.md'), 'utf8');
  createRelease(
    config.repo,
    `v${version}`,
    `Release ${version}`,
    `Objetivo cumplido: ${objective}\n\n${changelog}`,
    (err, release) => {
      if (err) return console.error(err);
      console.log('Release creada:', release.html_url);
    }
  );
}

// Para integración real, invocar autoReleaseOnObjective() tras cumplir un objetivo
// autoReleaseOnObjective('Ejemplo de objetivo', '0.1.1');
