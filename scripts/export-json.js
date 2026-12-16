#!/usr/bin/env node
'use strict';

// 一次性迁移 / 应急回滚工具：从现有 content/*.js 导出为 JSON 真相源。
// 正常开发流程请用 build.js（JSON -> JS），不要反向依赖本脚本。

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CONTENT = path.join(ROOT, 'content');
const DATA = path.join(ROOT, 'data');
fs.mkdirSync(DATA, { recursive: true });

function loadJsFiles(files) {
  global.window = {};
  for (const file of files) {
    const code = fs.readFileSync(path.join(CONTENT, file), 'utf8');
    try {
      eval(code);
    } catch (e) {
      console.error('加载失败 ' + file + ': ' + e.message);
      process.exit(1);
    }
  }
  return global.window;
}

const allFiles = fs.readdirSync(CONTENT)
  .filter(f => f.endsWith('.js') && f !== 'user-concepts.js')
  .sort();
const W = loadJsFiles(allFiles);

const META_KEYS = [
  'MRMATH_LEVELS', 'MRMATH_SUBJECTS', 'MRMATH_COURSES', 'MRMATH_LENSES',
  'MRMATH_DIAGRAMS', 'MRMATH_GAMEBEATS', 'MRMATH_INDUSTRY_LENS', 'MRMATH_SEED_COURSE'
];

const meta = {};
for (const key of META_KEYS) {
  if (!(key in W)) {
    console.error('缺少全局数据: ' + key);
    process.exit(1);
  }
  meta[key] = W[key];
}

const concepts = W.MRMATH_CONCEPTS || [];
const seedWindow = loadJsFiles(['concepts.js']);
const seedIds = (seedWindow.MRMATH_CONCEPTS || []).map(c => c.id);

function write(name, value) {
  const target = path.join(DATA, name);
  fs.writeFileSync(target, JSON.stringify(value, null, 2) + '\n', 'utf8');
  console.log('导出 ' + path.relative(ROOT, target) + ' (' +
    (Array.isArray(value) ? value.length + ' 项' : Object.keys(value).length + ' 键') + ')');
}

write('meta.json', meta);
write('concepts.json', concepts);
write('seed-ids.json', seedIds);

// 用户自建概念单独保留：阅读器读 JS，Godot 读 JSON，双份由 add-concept.html 同时生成。
const userFile = path.join(CONTENT, 'user-concepts.js');
if (!fs.existsSync(userFile)) {
  fs.writeFileSync(userFile, 'window.MRMATH_USER_CONCEPTS = [];\n', 'utf8');
}
write('user-concepts.json', W.MRMATH_USER_CONCEPTS || []);

console.log('\n完成。下一步：node scripts/build.js 生成浏览器 JS 层。');
