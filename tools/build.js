// Rebuild index.html after editing the notes:
//   npm install markdown-it @vscode/markdown-it-katex   then   node tools/build.js
// assets/katex.min.css and fonts must come from the same katex version that plugin uses.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const katex = require('@vscode/markdown-it-katex');
const md = require('markdown-it')({ html: false, linkify: false }).use(katex.default || katex);
const esc = md.utils.escapeHtml;

// Pictures referred to in the notes are drawn as interactive figures instead
const FIGURES = { 'EFC-diagrams': 'diagram', 'five-person-market': 'market', 'moral-hazard': 'hazard', 'who-is-covered': 'covered', 'spiral': 'spiral',
  'Baily-Chetty-diagram': 'baily', 'Pension-diagrams': 'panels', 'ETI-diagrams': 'eti', 'Laffer-diagram': 'laffer', 'Steeper-profile': 'steeper', 'Retirement-consumption': 'retire',
  '1-tax-rise': 'taxrise', '2-fixed-cost': 'fixedcost', '3-in-work-credit': 'credit', '4-control-groups': 'controls',
  'Education-diagrams': ['edu-free', 'edu-voucher', 'edu-subsidy', 'edu-spence'] };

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
// Swaps picture embeds for markers before rendering, then for the figure's slot after
function figures(src) {
  const embeds = [];
  const marked = src.replace(/!\[\[PP410_L\d+_([^\]]+)\.png\]\]/g, (_, f) => { if (!FIGURES[f]) throw new Error('No figure for ' + f); embeds.push(FIGURES[f]); return `\nFIGURE-${embeds.length - 1}\n`; });
  return [marked, html => html.replace(/<p>FIGURE-(\d+)<\/p>/g, (_, i) => [].concat(embeds[i]).map(k => `<div data-widget="${k}"></div>`).join(''))];
}
// Lines addressed to the author stay in the .md but are left off the web page
const PERSONAL = { 'PP410_L06_Education.md': [
  ['*I have no PP440 notes to work from, so correct this if it misjudges what you covered.*\n\n', ''],
  ['Your class notes sum it up as', 'The class notes sum it up as'],
  ['Your class notes put it as', 'The class notes put it as'],
  ['**The outlines are mine:** the project has no PP410 mark schemes.', '**The outlines are unofficial:** they are not from a mark scheme.'],
  [/### 13\.4 Held back for a timed mock[\s\S]*?(?=\n---\n)/, ''],
  [' The names of the PP410 notes are placeholders, so change them to match your vault.', ''],
] };
function note(file) {
  let src = fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '');
  for (const [from, to] of PERSONAL[file] || []) {
    if (!(from instanceof RegExp ? from.test(src) : src.includes(from))) throw new Error(`${file} text changed: ${from}`);
    src = src.replace(from, () => to);
  }
  const [marked, draw] = figures(src);
  src = marked;
  src = src.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, t, a) => `*${a || t}*`);
  const introEnd = src.indexOf('\n## ');   // only the opening box: elsewhere it would break $$ maths
  src = src.slice(0, introEnd).replace(/^(> .*)(?=\n> )/gm, '$1  ') + src.slice(introEnd);
  let n = 0;
  src = src.replace(/^> \[!\w+\] (.*)$/gm, '> **$1**\n>');   // boxes that don't fold
  return draw(render(src)).replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>')
    .replace(/<h2>/g, () => `<h2 id="s${++n}">`).replace(/<h1>[\s\S]*?<\/h1>/, '');
}

const TOPICS = [[2, 'Externalities, Public Goods & Internalities'], [3, 'Unemployment Insurance'], [4, 'Health Insurance'],
  [5, 'Social Security'], [6, 'Education'], [9, 'Taxation: Labour Supply, ETI and Design (Lectures 7-9)']];
const NOTES = { 3: 'PP410_L03_Unemployment-Insurance.md', 4: 'PP410_L04_Health-Insurance.md', 5: 'PP410_L05_Social-Security.md', 6: 'PP410_L06_Education.md' };
// Topics taught over several lectures get a page of cards, one per lecture
const LECTURES = { 9: [[7, 'Labour Supply', 'PP410_L07_Labour-Supply.md'], [8, 'Taxable Income Responses', 'PP410_L08_Taxable-Income.md'], [9, 'Tax Design']] };
const DISCLAIMER = '<p class="disclaimer">Student study notes. They may contain errors and are not official course material.</p>';

function page(file, tabTitle, heading, sub, body, scripts = '') {
  fs.writeFileSync(path.join(root, file), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(tabTitle)}</title>
<script>try{if(localStorage.theme==='light')document.documentElement.dataset.theme='light'}catch(e){}</script>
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


// Two sections, Notes and Revision, each page under one of them
const row = (items, on, cls) => `<div class="${cls}">${items.map(([href, name]) => `<a${href === on ? ' class="on"' : ''} href="${href}">${name}</a>`).join('')}</div>`;
const notesTabs = row([['index.html', 'Notes'], ['revision.html', 'Revision']], 'index.html', 'tabs');
const revisionTabs = row([['index.html', 'Notes'], ['revision.html', 'Revision']], 'revision.html', 'tabs');
const REVISION_TABS = [['revision.html', 'Summaries & flashcards'], ['practice.html', 'Practice questions'], ['answering-guide.html', 'Answering guide'], ['exam-strategy.html', 'Exam strategy']];
const revision = on => `${revisionTabs}\n${row(REVISION_TABS, on, 'tabs sub')}`;

const ready = n => NOTES[n] || (LECTURES[n] || []).some(l => l[2]);
const cards = TOPICS.map(([n, t]) => `<a class="card${ready(n) ? '' : ' soon'}" href="topic-${n}.html"><span>Topic ${n}</span><strong>${esc(t)}</strong><small>${ready(n) ? 'Read the notes →' : 'Coming soon'}</small></a>`).join('\n');
page('index.html', 'PP410 study notes', 'Study notes', 'PP410', `${notesTabs}\n<div class="cards">\n${cards}\n</div>`);

for (const [n, t] of TOPICS) {
  const heading = `Topic ${n}: ${t}`;
  if (LECTURES[n]) {
    page(`topic-${n}.html`, `${heading} · PP410`, heading, 'PP410', `${notesTabs}\n<div class="cards">\n${LECTURES[n].map(([l, name, file]) =>
      `<a class="card${file ? '' : ' soon'}" href="lecture-${l}.html"><span>Lecture ${l}</span><strong>${esc(name)}</strong><small>${file ? 'Read the notes →' : 'Coming soon'}</small></a>`).join('\n')}\n</div>\n<p><a href="index.html">← All topics</a></p>`);
    for (const [l, name, file] of LECTURES[n]) {
      const title = `Lecture ${l}: ${name}`, back = `<p><a href="topic-${n}.html">← Topic ${n} lectures</a></p>\n`;
      page(`lecture-${l}.html`, `${title} · PP410`, title, `PP410 · Topic ${n}`, (file ? '' : notesTabs) + back + (file ? note(file) : '<p class="empty">These notes are not up yet.</p>'), file ? '<script src="assets/widgets.js"></script>\n' : '');
    }
  }
  else if (NOTES[n]) page(`topic-${n}.html`, `${heading} · PP410`, heading, 'PP410', note(NOTES[n]), '<script src="assets/widgets.js"></script>\n');
  else page(`topic-${n}.html`, `${heading} · PP410`, heading, 'PP410', `${notesTabs}\n<p class="empty">These notes are not up yet.</p>\n<p><a href="index.html">← All topics</a></p>`);
}

// Exam strategy: its own tab, built from the .md with personal to-dos and reminders left out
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
const doc = text => md.render(text).replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, '</table></div>')
  .split('<h2>').map((part, i) => i ? `<h2 id="s${i}">${part}` : part).join('');
page('exam-strategy.html', 'Exam strategy · PP410', 'Exam strategy', 'PP410', revision('exam-strategy.html') + doc(plan));

// Answering guide: its own tab, with the change log and notes addressed to the author left out
let guide = fs.readFileSync(path.join(root, 'PP410_Answering_Guide.md'), 'utf8').replace(/\r\n/g, '\n').replace(/^# .*\n/m, '');
const edit = (from, to) => { if (!guide.includes(from)) throw new Error('Guide text changed: ' + from); guide = guide.replace(from, () => to); };
edit('Based on your lecture notes', 'Based on the lecture notes');
edit('across your notes', 'across the lecture notes');
edit('Tax design (Lecture 9) was not among the notes you attached, so check the welfare-weight material against it.', 'Tax design (Lecture 9) is not covered here.');
edit('Check your lecture notes for how far these were covered.', 'Check the lecture notes for how far these were covered.');
guide = guide.slice(0, guide.indexOf('\n## Appendix C'))
  .replace(/\\\[([\s\S]*?)\\\]/g, (_, m) => `$$\n${m.trim()}\n$$`).replace(/\\\((.*?)\\\)/g, (_, m) => `$${m}$`);   // \[ \] and \( \) maths
page('answering-guide.html', 'Answering guide · PP410', 'Answering guide', 'PP410', revision('answering-guide.html') + doc(guide));

// Practice questions: its own tab, one page per exam section
const PRACTICE = [['practice.html', 'Section A', 'Sets 2 to 6', 'PP410_Practice_Section_A.md'], ['practice-b.html', 'Section B', 'Weeks 2 to 4', 'PP410_Practice_Section_B.md']];
for (const [file, section, covers, source] of PRACTICE) {
  const text = fs.readFileSync(path.join(root, source), 'utf8').replace(/\r\n/g, '\n').replace(/^# .*\n/m, '');
  const sections = row(PRACTICE.map(([href, name]) => [href, name]), file, 'pills');
  page(file, `Practice questions, ${section} · PP410`, 'Practice questions', `PP410 · ${section}, ${covers}`, revision('practice.html') + sections + doc(text));
}

// Revision: a two-page summary and a flashcard deck for each consolidated note
const REVISION = [[3, 'Unemployment Insurance', 'topic-3'], [4, 'Health Insurance', 'topic-4'], [5, 'Social Security', 'topic-5'],
  [6, 'Education', 'topic-6'], [7, 'Labour Supply', 'lecture-7'], [8, 'Taxable Income Responses', 'lecture-8']];
const read = f => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n');
const links = (l, on, full) => row([[`${full}.html`, 'Full notes'], [`summary-${l}.html`, 'Two-page summary'], [`cards-${l}.html`, 'Flashcards']], on, 'pills');
for (const [l, name, full] of REVISION) {
  const pad = String(l).padStart(2, '0'), title = `Lecture ${l}: ${name}`;
  fs.writeFileSync(path.join(root, `${full}.html`), read(`${full}.html`).replace(DISCLAIMER, () => `${DISCLAIMER}\n${notesTabs}\n${links(l, `${full}.html`, full)}`));
  const [summary, draw] = figures(read(`PP410_L${pad}_Summary.md`));
  page(`summary-${l}.html`, `${title}, summary · PP410`, title, 'PP410 · Two-page summary',
    `${revision('revision.html')}\n${links(l, `summary-${l}.html`, full)}\n<div class="summary">${draw(doc(summary))}</div>`,
    summary === read(`PP410_L${pad}_Summary.md`) ? '' : '<script src="assets/widgets.js"></script>\n');
  const deck = read(`PP410_L${pad}_Flashcards.md`).trim().split(/\n\n+/).map(block => {
    const m = block.match(/^Q: (.*)\nA: ([\s\S]*)$/);
    if (!m) throw new Error(`Bad card in L${pad}: ${block}`);
    return `<button class="flash" type="button" aria-pressed="false"><span class="front">${md.renderInline(m[1])}</span><span class="back">${md.renderInline(m[2])}</span></button>`;
  });
  page(`cards-${l}.html`, `${title}, flashcards · PP410`, title, `PP410 · ${deck.length} flashcards`,
    `${revision('revision.html')}\n${links(l, `cards-${l}.html`, full)}\n<div class="deck-tools"><button type="button" data-deck="shuffle">Shuffle</button><button type="button" data-deck="reset">Turn all to front</button></div>\n<p class="hint">Select a card to reveal the back.</p>\n<div class="deck">\n${deck.join('\n')}\n</div>`,
    '<script src="assets/cards.js"></script>\n');
}
page('revision.html', 'Revision · PP410', 'Revision', 'PP410', `${revision('revision.html')}\n<div class="cards">\n${REVISION.map(([l, name]) =>
  `<div class="card"><span>Lecture ${l}</span><strong>${esc(name)}</strong><small><a href="summary-${l}.html">Two-page summary</a> · <a href="cards-${l}.html">Flashcards</a></small></div>`).join('\n')}\n</div>`);
