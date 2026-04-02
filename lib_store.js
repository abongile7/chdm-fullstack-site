
const fs = require('fs');
const path = require('path');

const STORAGE_DIR = path.join(process.cwd(), 'storage');

function ensureFile(fileName, fallback) {
  const filePath = path.join(STORAGE_DIR, fileName);
  if (!fs.existsSync(STORAGE_DIR)) {
    fs.mkdirSync(STORAGE_DIR, { recursive: true });
  }
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2), 'utf8');
  }
  return filePath;
}

function readCollection(fileName, fallback = []) {
  const filePath = ensureFile(fileName, fallback);
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (error) {
    return Array.isArray(fallback) ? [...fallback] : { ...fallback };
  }
}

function writeCollection(fileName, data) {
  const filePath = ensureFile(fileName, Array.isArray(data) ? [] : {});
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function appendCollection(fileName, item) {
  const current = readCollection(fileName, []);
  current.unshift(item);
  writeCollection(fileName, current);
  return item;
}

function makeReference(prefix) {
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `${prefix}-${date}-${random}`;
}

function toCSV(rows) {
  if (!rows.length) return '';
  const headers = Object.keys(rows[0]);
  const escapeValue = (value) => {
    const text = String(value ?? '');
    if (/[",\n]/.test(text)) {
      return `"${text.replace(/"/g, '""')}"`;
    }
    return text;
  };
  return [headers.join(','), ...rows.map((row) => headers.map((header) => escapeValue(row[header])).join(','))].join('\n');
}

module.exports = {
  readCollection,
  writeCollection,
  appendCollection,
  makeReference,
  toCSV
};
