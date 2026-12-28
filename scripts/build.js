#!/usr/bin/env node
'use strict';

// JSON 真相源 -> 浏览器可加载的 JS 层。
// 写入 content/concepts.js（元数据 + 种子概念）与 content/courses-<课程ID>.js。
// 同时同步 index.html 中标记区内的 <script> 列表。

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'data');
const CONTENT = path.join(ROOT, 'content');
const INDEX = path.join(ROOT, 'index.html');

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(DATA, name), 'utf8'));
}

const meta = readJson('meta.json');
const concepts = readJson('concepts.json');
const seedIds = new Set(readJson('seed-ids.json'));
const fishing = readJson('fishing.json');
const approach = readJson('approach.json');

const HEADER = '/* 生成文件，请勿手改。真相源：data/*.json；修改后运行 node scripts/build.js */\n';
const META_KEYS = Object.keys(meta);

// 1. concepts.js：全部元数据 + 种子概念
let core = HEADER + '(function(){\n  const w = window;\n';
for (const key of META_KEYS) {
  core += '  w.' + key + ' = ' + JSON.stringify(meta[key], null, 2) + ';\n';
}
const seeds = concepts.filter(c => seedIds.has(c.id));
core += '  w.MRMATH_CONCEPTS = ' + JSON.stringify(seeds, null, 2) + ';\n';
core += '})();\n';
fs.writeFileSync(path.join(CONTENT, 'concepts.js'), core, 'utf8');

// 1b. fishing.js：钓鱼游戏切片真相源，供 file:// 直接加载
let fishingJs = HEADER + 'window.MRMATH_FISHING = ' + JSON.stringify(fishing, null, 2) + ';\n';
fs.writeFileSync(path.join(CONTENT, 'fishing.js'), fishingJs, 'utf8');

// 1c. approach.js：逼近引擎真相源，供 file:// 直接加载
let approachJs = HEADER + 'window.MRMATH_APPROACH = ' + JSON.stringify(approach, null, 2) + ';\n';
fs.writeFileSync(path.join(CONTENT, 'approach.js'), approachJs, 'utf8');

// 2. 按课程分组生成 courses-<id>.js
const nonSeed = concepts.filter(c => !seedIds.has(c.id));
const groups = {};
for (const c of nonSeed) {
  const cid = c.courseId || '(unknown)';
  if (!groups[cid]) groups[cid] = [];
  groups[cid].push(c);
}

const generated = new Set();
for (const [cid, list] of Object.entries(groups)) {
  const name = 'courses-' + cid + '.js';
  generated.add(name);
  let src = HEADER + '(function(){\n  const w = window;\n';
  src += '  (w.MRMATH_CONCEPTS = w.MRMATH_CONCEPTS || []).push(\n';
  src += list.map(c => JSON.stringify(c, null, 2)).join(',\n');
  src += '\n  );\n})();\n';
  fs.writeFileSync(path.join(CONTENT, name), src, 'utf8');
}

// 3. 清理不再由真相源支持的旧课程文件
let removed = 0;
for (const file of fs.readdirSync(CONTENT)) {
  if (file.startsWith('courses-') && file.endsWith('.js') && !generated.has(file)) {
    fs.unlinkSync(path.join(CONTENT, file));
    console.log('清理旧文件 ' + file);
    removed++;
  }
}

// 4. 同步 index.html 脚本区
const coursesSorted = (meta.MRMATH_COURSES || [])
  .slice()
  .sort((a, b) => (a.order || 0) - (b.order || 0))
  .map(c => c.id);
const scriptLines = ['<script src="content/concepts.js"></script>',
  '<script src="content/user-concepts.js"></script>'];
for (const cid of coursesSorted) {
  if (generated.has('courses-' + cid + '.js')) {
    scriptLines.push('<script src="content/courses-' + cid + '.js"></script>');
  }
}
const block = '<!-- BEGIN GENERATED SCRIPTS -->\n' + scriptLines.join('\n') +
  '\n<!-- END GENERATED SCRIPTS -->';
const html = fs.readFileSync(INDEX, 'utf8');
const pattern = /<!-- BEGIN GENERATED SCRIPTS -->[\s\S]*?<!-- END GENERATED SCRIPTS -->/;
if (!pattern.test(html)) {
  console.error('index.html 缺少生成脚本标记区');
  process.exit(1);
}
fs.writeFileSync(INDEX, html.replace(pattern, block), 'utf8');

console.log('生成 concepts.js（元数据 ' + META_KEYS.length + ' 项 + 种子 ' + seeds.length + ' 概念）');
console.log('生成 fishing.js（' + fishing.fish.length + ' 种鱼 / 偶遇点）');
console.log('生成 approach.js（' + approach.challenges.length + ' 个逼近关卡 / ' + approach.modes.length + ' 种模式）');
console.log('生成课程文件 ' + generated.size + ' 个，概念 ' + nonSeed.length + ' 个');
console.log('清理旧文件 ' + removed + ' 个；index.html 脚本列表已同步');
console.log('下一步：npm run validate');
