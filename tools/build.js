// Rebuild index.html after editing the notes:
//   npm install markdown-it @vscode/markdown-it-katex   then   node tools/build.js
// assets/katex.min.css and fonts must come from the same katex version that plugin uses.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const katex = require('@vscode/markdown-it-katex');
const md = require('markdown-it')({ html: false, linkify: false }).use(katex.default || katex);
const esc = md.utils.escapeHtml;

let src = fs.readFileSync(path.join(root, 'PP410_L04_Health-Insurance.md'), 'utf8').replace(/\r\n/g, '\n');
src = src.replace(/^---\n[\s\S]*?\n---\n/, '');
// Pictures referred to in the note are drawn as interactive figures instead
const FIGURES = { 'EFC-diagrams': 'diagram', 'five-person-market': 'market', 'moral-hazard': 'hazard', 'who-is-covered': 'covered', 'spiral': 'spiral' };
const embeds = [];
src = src.replace(/!\[\[PP410_L04_([^\]]+)\.png\]\]/g, (_, f) => { embeds.push(FIGURES[f]); return `\nFIGURE-${embeds.length - 1}\n`; });
src = src.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, t, a) => `*${a || t}*`);

const introEnd = src.indexOf('\n## ');   // only the opening box: elsewhere it would break $$ maths
src = src.slice(0, introEnd).replace(/^(> .*)(?=\n> )/gm, '$1  ') + src.slice(introEnd);

// Obsidian callouts ("> [!question]- title") become collapsible boxes
function render(text) {
  const lines = text.split('\n'); let out = '', buf = [];
  const flush = () => { out += md.render(buf.join('\n')); buf = []; };
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^> \[!(\w+)\]-\s*(.*)$/);
    if (!m) { buf.push(lines[i]); continue; }
    flush();
    const body = [];
    while (i + 1 < lines.length && /^>/.test(lines[i + 1]) && !/^> \[!/.test(lines[i + 1])) body.push(lines[++i].replace(/^> ?/, ''));
    out += `<details class="${m[1]}"><summary>${md.renderInline(m[2])}</summary>${md.render(body.join('\n'))}</details>\n`;
  }
  flush(); return out;
}
let html = render(src);
html = html.replace(/<p>FIGURE-(\d+)<\/p>/g, (_, i) => `<div data-widget="${embeds[i]}"></div>`);
html = html.replace(/<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g, '<pre class="mermaid">$1</pre>');
html = html.replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>');
const toc = [];
html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, t) => {
  const id = 's' + (toc.length + 1); toc.push(`<li><a href="#${id}">${t}</a></li>`);
  return `<h2 id="${id}">${t}</h2>`;
});
html = html.replace(/<h1>[\s\S]*?<\/h1>/, '');

const TOPICS = [[2, 'Externalities, Public Goods & Internalities'], [3, 'Unemployment Insurance'], [4, 'Health Insurance'],
  [5, 'Social Security'], [9, 'Tax Design']];
const READY = 4;
const DISCLAIMER = '<p class="disclaimer">Student study notes. They may contain errors and are not official course material.</p>';

function page(file, tabTitle, heading, sub, body, scripts = '') {
  fs.writeFileSync(path.join(root, file), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(tabTitle)}</title>
<script>try{if(localStorage.theme==='light')document.documentElement.dataset.theme='light'}catch(e){}</script>
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap">
<link rel="stylesheet" href="assets/katex.min.css"><link rel="stylesheet" href="assets/style.css">
</head><body data-topics="${esc(JSON.stringify(TOPICS))}">
<canvas class="particles" aria-hidden="true"></canvas>
<a class="seal" href="index.html" aria-label="Home"><img src="assets/seal.svg" alt="Muawiya seal" width="64" height="64"></a>
<header><h1>${esc(heading)}</h1><p>${esc(sub)}</p></header>
<main>
${DISCLAIMER}
${body}
</main>
${scripts}<script src="assets/page.js"></script>
</body></html>
`);
}

const cards = TOPICS.map(([n, t]) => `<a class="card${n === READY ? '' : ' soon'}" href="topic-${n}.html"><span>Topic ${n}</span><strong>${esc(t)}</strong><small>${n === READY ? 'Read the notes →' : 'Coming soon'}</small></a>`).join('\n');
page('index.html', 'PP410 study notes', 'Study notes', 'PP410', `<div class="tabs"><a class="on" href="index.html">Topics</a><a href="exam-strategy.html">Exam strategy</a></div>\n<div class="cards">\n${cards}\n</div>`);

for (const [n, t] of TOPICS) {
  const heading = `Topic ${n}: ${t}`;
  if (n === READY) page(`topic-${n}.html`, `${heading} · PP410`, heading, 'PP410', html, '<script src="assets/widgets.js"></script>\n');
  else page(`topic-${n}.html`, `${heading} · PP410`, heading, 'PP410', '<p class="empty">These notes are not up yet.</p>\n<p><a href="index.html">← All topics</a></p>');
}

// Exam strategy: its own tab, built from the .md with personal to-dos and reminders left out
const tabs = on => `<div class="tabs"><a${on === 0 ? ' class="on"' : ''} href="index.html">Topics</a><a${on === 1 ? ' class="on"' : ''} href="exam-strategy.html">Exam strategy</a></div>`;
let plan = fs.readFileSync(path.join(root, 'PP410_Exam_Strategy.md'), 'utf8').replace(/\r\n/g, '\n')
  .replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^# .*\n/m, '');
const swap = (from, to) => { if (!plan.includes(from)) throw new Error('Strategy text changed: ' + from); plan = plan.replace(from, to); };
const cut = (from, to) => { const a = plan.indexOf(from), b = plan.indexOf(to); if (a < 0 || b < a) throw new Error('Strategy section changed: ' + from); plan = plan.slice(0, a) + plan.slice(b); };
swap(' Corrections from the later audit are already built in.', '');
swap(' in the project files:', ':');
swap('**Confirm it with Ben or Prof. Spinnewijn.**', '**Worth confirming.**');
cut('## 4. To do', '## 5. How reliable is this?');
swap('## 5. How reliable is this?', '## 4. How reliable is this?');
plan = plan.replace(/\[\[([^\]]+)\]\]/g, '$1').replace(/^> \[!\w+\] (.*)$/gm, '> **$1**\n>');
const planHtml = md.render(plan).replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>')
  .split('<h2>').map((part, i) => i ? `<h2 id="s${i}">${part}` : part).join('');
page('exam-strategy.html', 'Exam strategy · PP410', 'Exam strategy', 'PP410', tabs(1) + planHtml);
