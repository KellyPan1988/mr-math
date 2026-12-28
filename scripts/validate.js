#!/usr/bin/env node
'use strict';

// 校验 JSON 真相源本身，以及它生成的 JS 层是否与源一致。
// 这是长期数据完整性的守门脚本：npm run validate

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'data');
const CONTENT = path.join(ROOT, 'content');
const errors = [];
const warnings = [];

function fail(msg) { errors.push(msg); }
function warn(msg) { warnings.push(msg); }
function readJson(name) {
  try {
    return JSON.parse(fs.readFileSync(path.join(DATA, name), 'utf8'));
  } catch (e) {
    fail('读取/解析 data/' + name + ' 失败: ' + e.message);
    return null;
  }
}

const META_KEYS = ['MRMATH_LEVELS', 'MRMATH_SUBJECTS', 'MRMATH_COURSES', 'MRMATH_LENSES',
  'MRMATH_DIAGRAMS', 'MRMATH_GAMEBEATS', 'MRMATH_INDUSTRY_LENS', 'MRMATH_SEED_COURSE'];

// 1. 校验 JSON 源
const meta = readJson('meta.json') || {};
const concepts = readJson('concepts.json') || [];
const seedIds = readJson('seed-ids.json') || [];
const jsonUser = readJson('user-concepts.json') || [];
const fishing = readJson('fishing.json');
const approach = readJson('approach.json');

for (const key of META_KEYS) if (!(key in meta)) fail('meta.json 缺少: ' + key);

const ids = concepts.map(c => c.id);
const duplicates = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];

// 钓鱼游戏真相源校验
if (fishing) {
  const fids = (fishing.fish || []).map(f => f.id);
  const fdup = [...new Set(fids.filter((id, i) => fids.indexOf(id) !== i))];
  if (fdup.length) fail('钓鱼偶遇点重复 ID: ' + fdup.join(', '));
  for (const f of (fishing.fish || [])) {
    if (!f.conceptId || !ids.includes(f.conceptId)) fail('钓鱼偶遇点 ' + f.id + ' 指向不存在的概念: ' + f.conceptId);
    for (const k of ['name_zh', 'name_en', 'wonder_zh', 'wonder_en', 'color']) {
      if (!f[k]) fail('钓鱼偶遇点 ' + f.id + ' 缺少字段: ' + k);
    }
    if (!(f.weight > 0)) fail('钓鱼偶遇点 ' + f.id + ' 权重无效: ' + f.weight);
  }
}

// 逼近引擎真相源校验
if (approach) {
  const modeIds = new Set((approach.modes || []).map(m => m.id));
  const aids = (approach.challenges || []).map(c => c.id);
  const adup = [...new Set(aids.filter((id, i) => aids.indexOf(id) !== i))];
  if (adup.length) fail('逼近关卡重复 ID: ' + adup.join(', '));
  for (const ch of (approach.challenges || [])) {
    if (!ch.conceptId || !ids.includes(ch.conceptId)) fail('逼近关卡 ' + ch.id + ' 指向不存在的概念: ' + ch.conceptId);
    if (!modeIds.has(ch.mode)) fail('逼近关卡 ' + ch.id + ' 未知模式: ' + ch.mode);
    for (const k of ['title_zh', 'title_en', 'formula', 'targetLabel', 'wonder_zh', 'wonder_en', 'hint_zh', 'hint_en', 'color', 'kind']) {
      if (!ch[k]) fail('逼近关卡 ' + ch.id + ' 缺少字段: ' + k);
    }
    if (typeof ch.target !== 'number' || !isFinite(ch.target)) fail('逼近关卡 ' + ch.id + ' 目标真值无效: ' + ch.target);
  }
}
if (duplicates.length) fail('重复概念 ID: ' + duplicates.join(', '));

const REQUIRED = ['id', 'title_zh', 'title_en', 'subjectId', 'subject_zh', 'subject_en',
  'core_zh', 'core_en', 'level', 'diagram', 'courseId'];
for (const c of concepts) {
  const missing = REQUIRED.filter(k => !c[k]);
  if (missing.length) fail('概念 ' + (c.id || '(无 id)') + ' 缺少字段: ' + missing.join(', '));
}
for (const sid of seedIds) if (!ids.includes(sid)) fail('seed-ids.json 指向不存在的概念: ' + sid);

const subjects = new Set((meta.MRMATH_SUBJECTS || []).map(x => x.id));
const courses = new Set((meta.MRMATH_COURSES || []).map(x => x.id));
const lenses = new Set((meta.MRMATH_LENSES || []).map(x => x.id));
const diagrams = meta.MRMATH_DIAGRAMS || {};
for (const c of concepts) {
  if (c.subjectId && !subjects.has(c.subjectId)) fail('未知科目域: ' + c.id + ' -> ' + c.subjectId);
  if (c.courseId && !courses.has(c.courseId)) fail('未知课程: ' + c.id + ' -> ' + c.courseId);
  if (c.diagram && !(c.diagram in diagrams)) fail('未知配图键: ' + c.id + ' -> ' + c.diagram);
  for (const l of (c.lenses || [])) {
    if (!lenses.has(l)) fail('未知行业透镜: ' + c.id + ' -> ' + l);
  }
}

// 2. 加载生成物并与真相源逐项比对
global.window = {};
for (const file of fs.readdirSync(CONTENT).filter(f => f.endsWith('.js')).sort()) {
  const code = fs.readFileSync(path.join(CONTENT, file), 'utf8');
  try {
    eval(code);
  } catch (e) {
    fail('生成文件加载失败 ' + file + ': ' + e.message);
  }
}
const W = global.window;
const built = W.MRMATH_CONCEPTS || [];
if (built.length !== concepts.length) {
  fail('生成物概念数 ' + built.length + ' 与真相源 ' + concepts.length + ' 不一致');
}
const sourceMap = new Map(concepts.map(c => [c.id, JSON.stringify(c)]));
for (const c of built) {
  const expected = sourceMap.get(c.id);
  if (expected === undefined) fail('生成物含未知概念: ' + c.id);
  else if (JSON.stringify(c) !== expected) fail('生成物与真相源内容不一致: ' + c.id);
}
for (const key of META_KEYS) {
  if (JSON.stringify(W[key]) !== JSON.stringify(meta[key])) fail('元数据生成不一致: ' + key);
}
if (JSON.stringify(W.MRMATH_USER_CONCEPTS || []) !== JSON.stringify(jsonUser)) {
  fail('用户概念的 JS 与 JSON 两份不一致');
}
if (fishing && JSON.stringify(W.MRMATH_FISHING) !== JSON.stringify(fishing)) {
  fail('钓鱼真相源的 JS 与 JSON 两份不一致');
}
if (approach && JSON.stringify(W.MRMATH_APPROACH) !== JSON.stringify(approach)) {
  fail('逼近引擎真相源的 JS 与 JSON 两份不一致');
}

// 3. index.html 生成脚本区
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const block = html.match(/<!-- BEGIN GENERATED SCRIPTS -->([\s\S]*?)<!-- END GENERATED SCRIPTS -->/);
if (!block) {
  fail('index.html 缺少生成脚本标记区');
} else {
  const refs = [...block[1].matchAll(/src="(content\/[^"]+\.js)"/g)].map(m => m[1]);
  const withConcepts = new Set(concepts.map(c => c.courseId));
  const expected = ['content/concepts.js', 'content/user-concepts.js']
    .concat((meta.MRMATH_COURSES || []).slice()
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .filter(c => withConcepts.has(c.id))
      .map(c => 'content/courses-' + c.id + '.js'));
  for (const ref of expected) if (!refs.includes(ref)) fail('index.html 脚本区缺少: ' + ref);
  for (const ref of refs) {
    if (!fs.existsSync(path.join(ROOT, ref))) fail('index.html 引用了不存在的脚本: ' + ref);
  }
}

// 4. 覆盖率提示（非阻断）
const emptyCourses = [...courses].filter(id => !concepts.some(c => c.courseId === id));
if (emptyCourses.length) warn('无概念的课程: ' + emptyCourses.join(', '));

const bySubject = {};
for (const c of concepts) bySubject[c.subjectId] = (bySubject[c.subjectId] || 0) + 1;

console.log('真相源概念    : ' + concepts.length + '（生成物 ' + built.length + '）');
console.log('唯一 ID       : ' + new Set(ids).size);
console.log('科目域 / 课程 : ' + subjects.size + ' / ' + courses.size);
const diagramVariants = Object.values(diagrams).reduce((n, v) =>
  n + (v && typeof v === 'object' ? Object.keys(v).length : 1), 0);
console.log('行业透镜       : ' + lenses.size);
console.log('配图键 / 变体  : ' + Object.keys(diagrams).length + ' / ' + diagramVariants);
console.log('钓鱼偶遇点    : ' + (fishing ? fishing.fish.length : '缺失'));
console.log('逼近引擎关卡  : ' + (approach ? approach.challenges.length + ' / ' + approach.modes.length + ' 模式' : '缺失'));
console.log('各域概念数    : ' + JSON.stringify(bySubject));

if (warnings.length) {
  console.log('\n提示:');
  warnings.forEach(w => console.log('  - ' + w));
}
if (errors.length) {
  console.error('\n校验失败 (' + errors.length + ' 项):');
  errors.forEach(e => console.error('  - ' + e));
  process.exit(1);
}
console.log('\n校验通过：真相源与生成物一致，引用完整，页面脚本齐全。');
