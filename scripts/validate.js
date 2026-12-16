#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content');
const errors = [];
const warnings = [];

function fail(msg) { errors.push(msg); }
function warn(msg) { warnings.push(msg); }

// 1. 加载全部数据层文件（沿用浏览器中的 window 全局约定）
global.window = {};
const dataFiles = fs.readdirSync(CONTENT_DIR).filter(f => f.endsWith('.js')).sort();
for (const file of dataFiles) {
  const code = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
  try {
    eval(code);
  } catch (e) {
    fail('数据文件加载失败 ' + file + ': ' + e.message);
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

const W = global.window;
const concepts = W.MRMATH_CONCEPTS || [];
const subjects = new Set((W.MRMATH_SUBJECTS || []).map(x => x.id));
const courses = new Set((W.MRMATH_COURSES || []).map(x => x.id));
const lenses = new Set((W.MRMATH_LENSES || []).map(x => x.id));
const diagrams = W.MRMATH_DIAGRAMS || {};

// 2. 概念基本完整性
const ids = concepts.map(c => c.id);
const duplicates = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
if (duplicates.length) fail('重复概念 ID: ' + duplicates.join(', '));

const REQUIRED = ['id', 'title_zh', 'title_en', 'subjectId', 'subject_zh', 'subject_en',
  'core_zh', 'core_en', 'level', 'diagram', 'courseId'];
for (const c of concepts) {
  const missing = REQUIRED.filter(k => !c[k]);
  if (missing.length) fail('概念 ' + (c.id || '(无 id)') + ' 缺少字段: ' + missing.join(', '));
}

// 3. 引用完整性
for (const c of concepts) {
  if (c.subjectId && !subjects.has(c.subjectId)) fail('未知科目域: ' + c.id + ' -> ' + c.subjectId);
  if (c.courseId && !courses.has(c.courseId)) fail('未知课程: ' + c.id + ' -> ' + c.courseId);
  if (c.diagram && !(c.diagram in diagrams)) fail('未知配图键: ' + c.id + ' -> ' + c.diagram);
  for (const l of (c.lenses || [])) {
    if (!lenses.has(l)) fail('未知行业透镜: ' + c.id + ' -> ' + l);
  }
}

// 4. 页面引用的脚本文件是否存在
for (const page of ['index.html', 'add-concept.html']) {
  const html = fs.readFileSync(path.join(ROOT, page), 'utf8');
  const refs = [...html.matchAll(/src="(content\/[^"]+\.js)"/g)].map(m => m[1]);
  for (const ref of refs) {
    if (!fs.existsSync(path.join(ROOT, ref))) fail(page + ' 引用了不存在的脚本: ' + ref);
  }
}

// 5. 覆盖率提示（非阻断）
const emptyCourses = [...courses].filter(id => !concepts.some(c => c.courseId === id));
if (emptyCourses.length) warn('无概念的课程: ' + emptyCourses.join(', '));

const bySubject = {};
for (const c of concepts) bySubject[c.subjectId] = (bySubject[c.subjectId] || 0) + 1;

console.log('概念总数      : ' + concepts.length);
console.log('唯一 ID       : ' + new Set(ids).size);
console.log('科目域 / 课程 : ' + subjects.size + ' / ' + courses.size);
const diagramVariants = Object.values(diagrams).reduce((n, v) =>
  n + (v && typeof v === 'object' ? Object.keys(v).length : 1), 0);
console.log('行业透镜       : ' + lenses.size);
console.log('配图键 / 变体  : ' + Object.keys(diagrams).length + ' / ' + diagramVariants);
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
console.log('\n校验通过：无重复 ID，引用完整，页面脚本齐全。');
