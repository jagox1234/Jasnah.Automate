// updater.test.js
// Test básico para updater.js

const assert = require('assert');
const fs = require('fs');
const path = require('path');

describe('Updater', function() {
  it('Debe cargar la configuración correctamente', function() {
    const configPath = path.join(__dirname, '../config.json');
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    assert.ok(config.repo);
    assert.ok(config.currentVersion);
    assert.ok(config.checkIntervalHours);
  });
});
