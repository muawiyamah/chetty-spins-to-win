// Interactive figures, added for the web page
(() => {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  const sv = (tag, a, text) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in a) e.setAttribute(k, a[k]); if (text !== undefined) e.textContent = text; return e; };
  const fix = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d).replace('-', '−');
  const gbp = (v, d = 2) => (v < -0.005 ? '−£' : '£') + Math.round(Math.abs(v) * 10 ** d) / 10 ** d;

  // Where a figure goes: a placeholder left by the build, the end of a subsection, or before a section's first question
  function place(where, box) {
    const slot = document.querySelector(`[data-widget="${where}"]`);
    if (slot) return slot.replaceWith(box);
    const h = [...document.querySelectorAll('main h2, main h3')].find(x => x.textContent.startsWith(where));
    if (!h) return;
    let next = h.nextElementSibling;
    while (next && !(/^H[23]$/.test(next.tagName) || (h.tagName === 'H2' && next.tagName === 'DETAILS'))) next = next.nextElementSibling;
    next ? next.before(box) : h.parentNode.append(box);
  }

  // controls: range {id,label,min,max,step,value}, tick box {id,label,check}, number {id,label,number,value}
  // buttons: [label, fn(values, state)]; presets set several controls at once
  function widget(where, title, note, { controls = [], buttons = [], height = 230 }, draw) {
    const box = el('figure', 'widget'), panel = el('div', 'controls'), out = el('div', 'readout');
    const svg = height ? sv('svg', { viewBox: `0 0 360 ${height}`, role: 'img', 'aria-label': title }) : null;
    out.setAttribute('aria-live', 'polite');
    box.append(el('figcaption', '', title), el('p', 'hint', note));
    const inputs = {}, state = { step: 0 };
    for (const c of controls) {
      const label = el('label'), input = el('input'), shown = el('b');
      if (c.check) { input.type = 'checkbox'; label.className = 'check'; label.append(input, el('span', '', c.label)); }
      else {
        if (c.number) Object.assign(input, { type: 'number', step: 'any' });
        else Object.assign(input, { type: 'range', min: c.min, max: c.max, step: c.step || 1 });
        input.value = c.value;
        const head = el('span', '', c.label + ' '); if (!c.number) head.append(shown); label.append(head, input);
      }
      inputs[c.id] = { input, shown }; panel.append(label);
      input.addEventListener('input', () => { state.step = 0; update(); });
    }
    const set = values => { for (const id in values) { const i = inputs[id].input; if (i.type === 'checkbox') i.checked = values[id]; else i.value = values[id]; } state.step = 0; update(); };
    const row = el('div', 'buttons');
    const add = (name, fn) => { const b = el('button', '', name); b.type = 'button'; b.addEventListener('click', fn); row.append(b); };
    for (const [name, fn] of buttons) add(name, () => typeof fn === 'function' ? (fn(state), update()) : set(fn));
    add('Reset', () => (state.panel = 0, set(Object.fromEntries(controls.map(c => [c.id, c.check ? false : c.value])))));
    if (svg) box.append(svg);
    box.append(out, panel, row);
    place(where, box);
    function update() {
      const v = {};
      for (const c of controls) { const { input, shown } = inputs[c.id]; v[c.id] = c.check ? input.checked : input.value === '' ? NaN : +input.value; shown.textContent = input.value; }
      if (svg) svg.textContent = ''; out.textContent = '';
      draw(v, svg, lines => lines.forEach(([k, val, strong]) => { const r = el('div', strong ? 'strong' : ''); r.append(el('span', '', k), el('b', '', val)); out.append(r); }), state);
    }
    update();
  }

  const line = (s, x1, y1, x2, y2, cls) => s.append(sv('line', { x1, y1, x2, y2, class: cls }));
  const text = (s, x, y, t, cls = '', anchor = 'start') => s.append(sv('text', { x, y, class: cls, 'text-anchor': anchor }, t));
  const rect = (s, x, y, w, h, cls) => s.append(sv('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), rx: 2, class: cls }));
  const poly = (s, pts, cls) => s.append(sv('polygon', { points: pts.map(p => p.join(',')).join(' '), class: cls }));
  const legend = (s, y, items) => { let x = 8; for (const [cls, name, box] of items) { box ? rect(s, x, y - 8, 10, 10, cls) : line(s, x, y - 3, x + 16, y - 3, cls); text(s, x + (box ? 15 : 21), y + 1, name); x += (box ? 27 : 33) + name.length * 5.8; } };

  // Straight-line market: demand A − Bq, average cost a − bq, so marginal cost a − 2bq
  function market({ A, B, a, b }) {
    const D = q => A - B * q, AC = q => a - b * q, MC = q => a - 2 * b * q;
    if (!(B - b > 0 && B - 2 * b > 0)) return null;
    const qm = (A - a) / (B - b), qe = (A - a) / (B - 2 * b);
    if (!(qm > 0 && qm <= 1 && qe > 0 && qe <= 1)) return null;
    const cde = Math.abs(qe - qm) * Math.abs(D(qm) - MC(qm)) / 2;
    const mandate = (A - a) * (1 - qm) - (B - 2 * b) * (1 - qm * qm) / 2;
    return { D, AC, MC, qm, qe, cde, mandate, pm: D(qm), pe: D(qe), egh: cde - mandate, kind: b > 0 ? 'Adverse' : b < 0 ? 'Advantageous' : 'None' };
  }

  // Each topic page draws only its own figures
  // Topics 3 to 5 are one lecture each, so their summary pages (titled "Lecture n") draw the same figures
  const topic = +(document.querySelector('header h1').textContent.match(/^(?:Topic|Lecture) (\d+)/) || [])[1];
  if (topic === 4) {
  // 1. The selection diagram
  widget('diagram', 'Play: the selection diagram', 'Notice that the market (C) stops left of the efficient point (E) under adverse selection, and goes past it under advantageous selection.', {
    height: 250,
    controls: [
      { id: 'A', label: 'Demand intercept', min: 100, max: 200, step: 5, value: 160 }, { id: 'B', label: 'Demand slope', min: 60, max: 200, step: 5, value: 150 },
      { id: 'a', label: 'Cost intercept', min: 0, max: 150, step: 5, value: 120 }, { id: 'b', label: 'AC falls with Q by (negative: rises)', min: -60, max: 80, step: 5, value: 50 },
      { id: 'l', label: 'Cost of raising £1 of tax (λ)', min: 0, max: 0.6, step: 0.05, value: 0.3 },
    ],
    buttons: [['Adverse selection', { A: 160, B: 150, a: 120, b: 50 }], ['Advantageous selection', { A: 140, B: 100, a: 20, b: -50 }]],
  }, (v, s, say) => {
    const m = market(v);
    if (!m) { text(s, 180, 120, 'These lines do not cross inside the market.', 'mut', 'middle'); return say([['Try', 'press one of the panel buttons']]); }
    const top = Math.max(v.A, m.MC(0), m.MC(1), 10), X = q => 34 + q * 300, Y = p => 205 - Math.max(0, p) / top * 190;
    const P = (q, p) => [X(q), Y(p)];
    poly(s, [P(m.qm, m.pm), P(m.qm, m.MC(m.qm)), P(m.qe, m.pe)], 'loss');
    if (m.kind === 'Adverse' && m.MC(1) > m.D(1)) poly(s, [P(m.qe, m.pe), P(1, m.MC(1)), P(1, m.D(1))], 'grey');
    line(s, 34, 205, 340, 205, 'axis'); line(s, 34, 12, 34, 205, 'axis');
    // each line is cut off where it would go below zero
    const seg = (f, cls) => { const end = f(1) >= 0 ? 1 : f(0) / (f(0) - f(1)); line(s, X(0), Y(f(0)), X(end), Y(f(end)), cls); };
    seg(m.D, 'trt'); seg(m.AC, 'ctl'); seg(m.MC, 'est');
    for (const [q, p, name] of [[m.qm, m.pm, 'C'], [m.qm, m.MC(m.qm), 'D'], [m.qe, m.pe, 'E']]) { s.append(sv('circle', { cx: X(q), cy: Y(p), r: 3.5, class: 'pt' })); text(s, X(q) + 5, Y(p) - 6, name); }
    for (const q of [m.qm, m.qe]) line(s, X(q), Y(q === m.qm ? m.pm : m.pe), X(q), 205, 'rule');
    text(s, X(m.qm), 217, fix(m.qm), 'mut', 'middle'); text(s, X(m.qe), 217, fix(m.qe), 'mut', 'middle');
    text(s, 340, 229, 'Share insured, Q', 'mut', 'end'); text(s, 38, 14, 'Price and cost', 'mut');
    legend(s, 244, [['trt', 'Demand'], ['ctl', 'AC'], ['est', 'MC'], ['loss', 'CDE', 1], ['grey', 'EGH', 1]]);
    const lines = [['Selection', m.kind], ['Market: share insured, price', `${fix(m.qm)} at ${gbp(m.pm)}`], ['Efficient: share insured, price', `${fix(m.qe)} at ${gbp(m.pe)}`], ['Welfare cost of selection (CDE)', gbp(m.cde), true]];
    if (m.kind === 'Adverse') {
      const subsidy = m.cde - v.l * (m.pm - m.pe) * m.qe;
      lines.push(['Loss from a mandate (EGH)', gbp(m.egh)], ['Mandate: CDE − EGH', gbp(m.mandate)], ['Subsidy to reach E: CDE − λ × bill', gbp(subsidy)],
        ['Better than the market', m.mandate > 0.005 && m.mandate >= subsidy ? 'mandate' : subsidy > 0.005 ? 'subsidy' : 'neither', true]);
    } else if (m.kind === 'Advantageous') lines.push(['Mandate (makes it worse)', gbp(m.mandate)], ['Better than the market', 'a tax that raises the price to E', true]);
    else lines.push(['Policy', 'no selection to fix']);
    say(lines);
  });

  // People as bars: value is the bar, cost is the white tick
  function people(s, values, costs, buys, price, bottom = 170) {
    const Y = p => bottom - p * 1.45;
    values.forEach((val, i) => {
      const x = 24 + i * 66;
      rect(s, x, Y(val), 42, val * 1.45, buys[i] ? 'fill-trt' : 'grey');
      line(s, x - 5, Y(costs[i]), x + 47, Y(costs[i]), 'mark');
      text(s, x + 21, bottom + 14, 'Person ' + (i + 1), 'mut', 'middle'); text(s, x + 21, bottom + 27, buys[i] ? 'buys' : 'out', buys[i] ? '' : 'mut', 'middle');
    });
    line(s, 10, Y(price), 350, Y(price), 'est dash'); text(s, 350, Y(price) - 4, 'Price ' + gbp(price, 1), '', 'end');
    legend(s, 214, [['fill-trt', 'Value (buys)', 1], ['grey', 'Value (out)', 1], ['mark', 'Cost'], ['est', 'Price']]);
  }

  // 2. Five-person market
  widget('market', 'Play: the five-person market', 'Drag the price and watch who buys and whether the insurer can survive. Tick the boxes to impose a mandate or flip to advantageous selection.', {
    height: 222,
    controls: [{ id: 'p', label: 'Price (£)', min: 20, max: 100, value: 75 }, { id: 'm', label: 'Mandate, priced to break even', check: true }, { id: 'adv', label: 'Advantageous selection (section 7)', check: true }],
    buttons: [['Show the market price', s => { s.jump = true; }]],
  }, (v, s, say, state) => {
    const values = v.adv ? [90, 75, 60, 50, 35] : [100, 80, 60, 45, 20], costs = v.adv ? [20, 35, 50, 65, 80] : [85, 65, 50, 40, 30];
    const eq = v.adv ? 42.5 : 75, price = v.m ? costs.reduce((p, q) => p + q) / 5 : state.jump ? eq : v.p;
    state.jump = false;
    const buys = values.map(x => v.m || x >= price), n = buys.filter(Boolean).length;
    const sum = arr => arr.reduce((t, x, i) => t + (buys[i] ? x : 0), 0), profit = n * price - sum(costs), surplus = sum(values) - sum(costs);
    people(s, values, costs, buys, price);
    say([['Buyers', `${n} of 5`], ['Insurer', !n ? 'sells nothing' : Math.abs(profit) < 0.01 ? 'breaks even' : profit > 0 ? `makes ${gbp(profit)}: a rival undercuts` : `loses ${gbp(-profit)}: price must rise`],
      ['Total surplus (value − cost)', gbp(surplus), true], ['Best possible surplus', gbp(v.adv ? 120 : 45)]]);
  });

  // 3. Unravelling
  const UV = [100, 80, 60, 45, 30], UC = [95, 72, 50, 36, 22];
  const rounds = [55];
  while (rounds.length < 6) { const last = rounds[rounds.length - 1], c = UC.filter((_, i) => UV[i] >= last), next = c.reduce((a, b) => a + b, 0) / c.length; if (next === last) break; rounds.push(next); }
  widget('5.5', 'Play: unravelling', 'Everyone here values cover above their own cost. The insurer starts at the average cost of all five, then reprices each round.', {
    height: 222, buttons: [['Next round', st => { st.step = Math.min(st.step + 1, rounds.length - 1); }]],
  }, (v, s, say, st) => {
    const price = rounds[st.step], buys = UV.map(x => x >= price), c = UC.filter((_, i) => buys[i]), avg = c.reduce((a, b) => a + b, 0) / c.length;
    people(s, UV, UC, buys, price);
    say([['Round', `${st.step + 1} of ${rounds.length}`], ['Premium', gbp(price, 1)], ['Average cost of those who buy', gbp(avg, 1)],
      [st.step === rounds.length - 1 ? 'Settled: good trades lost' : 'The insurer loses money, so next round', st.step === rounds.length - 1 ? `${5 - c.length} of 5` : `premium ${gbp(avg, 1)}`, true]]);
  });

  // 4. Moral hazard
  widget('hazard', 'Play: moral hazard', 'A visit costs £100 to provide. The benefit of each extra visit falls. Change what the patient pays.', {
    height: 225, controls: [{ id: 'c', label: 'Patient pays per visit (£)', min: 0, max: 100, step: 5, value: 10 }],
  }, (v, s, say) => {
    const B = m => 120 - 10 * m, visits = (120 - v.c) / 10, best = 2, X = m => 34 + m / 12 * 300, Y = p => 195 - p / 120 * 180;
    poly(s, [[X(best), Y(100)], [X(visits), Y(100)], [X(visits), Y(v.c)]], 'loss');
    line(s, 34, 195, 340, 195, 'axis'); line(s, 34, 10, 34, 195, 'axis');
    line(s, X(0), Y(B(0)), X(12), Y(B(12)), 'trt'); line(s, 34, Y(100), 340, Y(100), 'est'); line(s, 34, Y(v.c), 340, Y(v.c), 'ctl dash');
    text(s, 340, Y(100) - 4, 'Full cost £100', '', 'end'); text(s, 38, Y(v.c) - 4, 'Patient pays £' + v.c, 'mut');
    for (const m of [best, visits]) line(s, X(m), Y(B(m)), X(m), 195, 'rule');
    text(s, X(best), 208, 'M*', 'mut', 'middle'); if (visits > best) text(s, X(visits), 208, 'M₁', 'mut', 'middle');
    text(s, 340, 221, 'Visits', 'mut', 'end'); text(s, 38, 12, 'Price and benefit', 'mut');
    say([['Efficient number of visits (M*)', String(best)], ['Visits chosen (M₁)', fix(visits, 1)], ['Deadweight loss', gbp((100 - v.c) * (visits - best) / 2), true], ['Patient’s bill if they need the efficient care', gbp(best * v.c)]]);
  });

  // 5. Exam solver
  widget('15.', 'Play: the exam routine, step by step', 'Enter two data points (price, share insured in %, average cost) and reveal one step at a time. It assumes straight lines and λ = 0.3.', {
    height: 0,
    controls: [{ id: 'p1', label: 'Point 1: price (£)', number: true, value: 80 }, { id: 'q1', label: 'Point 1: share insured (%)', number: true, value: 40 }, { id: 'c1', label: 'Point 1: average cost (£)', number: true, value: 80 },
      { id: 'p2', label: 'Point 2: price (£)', number: true, value: 50 }, { id: 'q2', label: 'Point 2: share insured (%)', number: true, value: 60 }, { id: 'c2', label: 'Point 2: average cost (£)', number: true, value: 70 }],
    buttons: [['Next step', st => { st.step++; }]],
  }, (v, s, say, st) => {
    const q1 = v.q1 / 100, q2 = v.q2 / 100, B = (v.p1 - v.p2) / (q2 - q1), A = v.p1 + B * q1, b = (v.c1 - v.c2) / (q2 - q1), a = v.c1 + b * q1;
    const m = B > 0 && market({ A, B, a, b });
    if (!m) return say([['Check the numbers', 'demand must slope down and the lines must cross between 0% and 100%']]);
    const L = (c, k) => `${fix(c)} ${k >= 0 ? '−' : '+'} ${fix(Math.abs(k))}Q`, pct = q => fix(q * 100, 1) + '%';
    const steps = [['1. Direction', m.kind === 'None' ? 'no selection' : m.kind.toLowerCase()], ['2. Equilibrium (p = AC)', `${pct(m.qm)} at ${gbp(m.pm)}`], ['3. Demand', L(A, B)], ['4. AC, then MC', `${L(a, b)}; ${L(a, 2 * b)}`],
      ['5. Efficient (demand = MC)', `${pct(m.qe)} at ${gbp(m.pe)}`], ['6. CDE per person', gbp(m.cde)], ['7. Mandate', `${m.mandate > 0.005 ? 'raises' : m.mandate < -0.005 ? 'lowers' : 'does not change'} welfare (${gbp(m.mandate)})`]];
    if (m.kind === 'Adverse') { const gain = (m.pm - m.MC(m.qm)) / B, cost = 0.3 * m.qm; steps.push(['8. First pound of subsidy', `${fix(gain, 3)} against ${fix(cost, 3)}: ${gain > cost ? 'passes' : 'fails'}`]); }
    st.step = Math.min(st.step, steps.length);
    say(st.step ? steps.slice(0, st.step) : [['Work it out first, then press', 'Next step']]);
  });

  // 6. Ageing and sorting
  widget('12.5', 'Play: ageing or sorting?', 'The recap example. A, B and C are low-income at 40. By 50, healthy A has moved up and D has fallen ill and joined. Higher score means sicker.', {
    height: 190, controls: [{ id: 'g', label: 'How much sicker the original members get', min: 0, max: 4, step: 0.5, value: 2 }, { id: 'd', label: 'D’s score on joining', min: 4, max: 14, value: 10 }],
  }, (v, s, say) => {
    const at40 = [['A', 2], ['B', 4], ['C', 6]], at50 = [['B', 4 + v.g], ['C', 6 + v.g], ['D', v.d]];
    const Y = n => 160 - n / 14 * 140;
    [[at40, 'At 40', 30], [at50, 'At 50', 200]].forEach(([group, name, x0]) => {
      group.forEach(([who, score], i) => { const x = x0 + i * 46; rect(s, x, Y(score), 32, 160 - Y(score), who === 'D' ? 'fill-est' : 'fill-trt'); text(s, x + 16, Y(score) - 4, fix(score, 1), '', 'middle'); text(s, x + 16, 174, who, 'mut', 'middle'); });
      const avg = group.reduce((t, x) => t + x[1], 0) / 3; line(s, x0 - 6, Y(avg), x0 + 130, Y(avg), 'mark dash'); text(s, x0 + 62, 188, `${name}: average ${fix(avg, 1)}`, '', 'middle');
    });
    const rise = at50.reduce((t, x) => t + x[1], 0) / 3 - 4, sorting = rise - v.g;
    say([['Rise in the group’s average', fix(rise)], ['Ageing (same people)', fix(v.g)], ['Sorting (who moved in and out)', fix(sorting)], ['Sorting’s share of the rise', rise > 0 && sorting >= 0 ? Math.round(100 * sorting / rise) + '%' : 'not meaningful here', true]]);
  });

  // 7. Who is covered
  widget('covered', 'Play: who is covered', 'Everyone lined up from highest value to lowest. Move the market outcome and the efficient point.', {
    height: 85, controls: [{ id: 'm', label: 'Market: share insured (%)', min: 5, max: 95, value: 40 }, { id: 'e', label: 'Efficient: share insured (%)', min: 5, max: 100, value: 80 }],
  }, (v, s, say) => {
    const e = Math.max(v.e, v.m), X = q => 10 + q * 3.4;
    rect(s, X(0), 22, v.m * 3.4, 28, 'fill-trt'); rect(s, X(v.m), 22, (e - v.m) * 3.4, 28, 'fill-est'); rect(s, X(e), 22, (100 - e) * 3.4, 28, 'grey');
    text(s, X(v.m), 16, 'C', '', 'middle'); text(s, X(e), 64, 'E', '', 'middle');
    legend(s, 80, [['fill-trt', 'Covered', 1], ['fill-est', 'Should be (CDE)', 1], ['grey', 'Shouldn’t be (EGH)', 1]]);
    const ratio = e > v.m ? ((100 - e) / (e - v.m)) ** 2 : null;
    say([['EGH ÷ CDE (straight lines)', ratio === null ? 'no CDE to recover' : fix(ratio)], ['A mandate is', ratio === null || ratio > 1 ? 'worse than the market' : ratio === 1 ? 'no different' : 'better than the market', true]]);
  });

  // 8. The spiral
  widget('spiral', 'Play: does the spiral stop?', 'Each price rise drives people out and raises average cost again. Choose how much of one rise comes back as the next. Alcoa is about 0.16.', {
    height: 150, controls: [{ id: 'r', label: 'Next rise as a share of the last', min: 0.1, max: 1.4, step: 0.02, value: 0.16 }],
  }, (v, s, say) => {
    const steps = Array.from({ length: 7 }, (_, i) => 10 * v.r ** i), top = Math.max(...steps);
    steps.forEach((x, i) => { const h = x / top * 100; rect(s, 20 + i * 48, 120 - h, 30, h, 'fill-est'); text(s, 35 + i * 48, 116 - h, fix(x, 1), '', 'middle'); text(s, 35 + i * 48, 134, 'Rise ' + (i + 1), 'mut', 'middle'); });
    say([['Starting from a £10 rise, the total ends up', v.r < 1 ? gbp(10 / (1 - v.r)) : 'growing without limit'], ['The market', v.r < 1 ? 'settles (AC flatter than demand)' : v.r > 1.001 ? 'collapses (AC steeper than demand)' : 'never settles', true]]);
  });
  }

  const dot = (s, x, y, label, cls = '') => { s.append(sv('circle', { cx: x, cy: y, r: 3.5, class: 'pt' })); if (label) text(s, x + 5, y - 6, label, cls); };
  const axes = (s, bottom, xName, yName) => { line(s, 34, bottom, 340, bottom, 'axis'); line(s, 34, 10, 34, bottom, 'axis'); text(s, 38, 14, yName, 'mut'); text(s, 340, bottom + 26, xName, 'mut', 'end'); };
  const curve = (s, pts, cls) => pts.slice(1).forEach((p, i) => line(s, pts[i][0], pts[i][1], p[0], p[1], cls));
  const pct = v => fix(v * 100, 0) + '%';

  if (topic === 3) {
  widget('baily', 'Play: the Baily–Chetty diagram', 'Notice where the falling benefit line crosses the flat cost line: that is r*. More risk aversion (γ) moves it right; a bigger elasticity (ε) moves it left.', {
    height: 248,
    controls: [{ id: 'r', label: 'Replacement rate today (%)', min: 0, max: 85, value: 50 }, { id: 'g', label: 'Risk aversion (γ)', min: 1, max: 10, step: 0.5, value: 5 },
      { id: 'e', label: 'Elasticity (ε)', min: 0.1, max: 1.5, step: 0.05, value: 0.5 }, { id: 'u', label: 'Count lost taxes: use ε/π with 7.6% unemployment', check: true }],
  }, (v, s, say) => {
    const cost = v.u ? v.e / 0.924 : v.e, MB = r => v.g * (0.24 - 0.28 * r), best = Math.max(0, (0.24 - cost / v.g) / 0.28);
    const top = Math.max(MB(0), cost) * 1.12, X = r => 34 + r / 0.857 * 306, Y = y => 195 - y / top * 175, r = v.r / 100;
    axes(s, 195, 'Replacement rate, b/w', 'Extra value or cost per £1 moved');
    for (const x of [0, 0.25, 0.5, 0.75]) text(s, X(x), 208, x ? x * 100 + '%' : '0', 'mut', 'middle');
    line(s, X(0), Y(MB(0)), X(0.857), Y(MB(0.857)), 'trt'); line(s, 34, Y(cost), 340, Y(cost), 'est');
    line(s, X(r), Y(MB(r)), X(r), 195, 'rule'); dot(s, X(r), Y(MB(r))); text(s, X(r) + 4, 188, 'today', 'mut');
    if (best > 0) { dot(s, X(best), Y(cost), 'r*'); } else text(s, 40, Y(cost) - 6, 'r* = 0');
    legend(s, 244, [['trt', 'Insurance value (MB)'], ['est', 'Moral hazard cost (MC)']]);
    say([['Consumption drop today', pct(0.24 - 0.28 * r)], ['Insurance value of the last £1', gbp(MB(r))], ['Moral hazard cost of the last £1', gbp(cost)],
      ['So benefits should', Math.abs(MB(r) - cost) < 0.005 ? 'stay put' : MB(r) > cost ? 'rise' : 'fall', true], ['Best replacement rate (r*)', best > 0 ? pct(best) : '0%: even the first £1 costs more than it is worth', true]]);
  });

  widget('4.2', 'Play: why insurance has value', 'Move money from the employed state to the unemployed state and compare what a pound is worth in each. Pay when employed is 100; each state is equally likely here.', {
    height: 210, controls: [{ id: 'u', label: 'Consumption when unemployed', min: 40, max: 100, value: 80 }, { id: 'g', label: 'Risk aversion (γ)', min: 0, max: 5, step: 0.5, value: 2 }],
  }, (v, s, say) => {
    const util = c => Math.abs(v.g - 1) < 1e-9 ? Math.log(c) : c ** (1 - v.g) / (1 - v.g), lo = util(40), hi = util(110);
    const X = c => 34 + (c - 40) / 70 * 306, Y = c => 180 - (util(c) - lo) / (hi - lo) * 160;
    axes(s, 180, 'Consumption', 'Utility');
    curve(s, Array.from({ length: 36 }, (_, i) => [X(40 + 2 * i), Y(40 + 2 * i)]), 'trt');
    for (const [c, name] of [[v.u, 'unemployed'], [100, 'employed']]) { line(s, X(c), Y(c), X(c), 180, 'rule'); dot(s, X(c), Y(c)); if (name === 'employed' || v.u <= 82) text(s, X(c), 194, name, 'mut', 'middle'); }
    const ratio = (100 / v.u) ** v.g;
    say([['£1 is worth, relative to when employed', fix(ratio) + ' times'], ['Extra value (exact)', gbp(ratio - 1)], ['Approximation γ × Δc/c', gbp(v.g * (100 - v.u) / 100)],
      ['Full insurance would', v.u === 100 ? 'change nothing: already there' : v.g === 0 ? 'add nothing: no risk aversion' : 'raise welfare, if effort did not change', true]]);
  });

  widget('7.1', 'Play: who should get more?', 'Compare two groups: insurance value per unit of moral hazard cost. Starts at the practice example, with γ the same for both.', {
    height: 120, controls: [{ id: 'd1', label: 'Short-term: consumption drop (%)', min: 1, max: 20, value: 6 }, { id: 'c1', label: 'Short-term: cost', min: 0.1, max: 1.2, step: 0.05, value: 0.6 },
      { id: 'd2', label: 'Long-term: consumption drop (%)', min: 1, max: 20, value: 9 }, { id: 'c2', label: 'Long-term: cost', min: 0.1, max: 1.2, step: 0.05, value: 0.45 }],
  }, (v, s, say) => {
    const a = v.d1 / 100 / v.c1, b = v.d2 / 100 / v.c2, top = Math.max(a, b);
    [['Short-term', a, 'fill-trt'], ['Long-term', b, 'fill-est']].forEach(([name, x, cls], i) => { const y = 20 + i * 50; text(s, 8, y, name, 'mut'); rect(s, 8, y + 7, x / top * 300, 20, cls); text(s, 14 + x / top * 300, y + 22, fix(x, 2)); });
    say([['Long-term ÷ short-term', fix(b / a) + ' times'], ['Pay relatively more to', Math.abs(a - b) < 0.0005 ? 'neither' : b > a ? 'the long-term unemployed' : 'the short-term unemployed', true]]);
  });

  widget('8.2', 'Play: the simulated instrument', 'Two states with the identical law: low earners get 50%, high earners 30%. Change who loses their job in each.', {
    height: 130, controls: [{ id: 'a', label: 'State A: low earners among the unemployed (%)', min: 0, max: 100, step: 5, value: 80 }, { id: 'b', label: 'State B: low earners among the unemployed (%)', min: 0, max: 100, step: 5, value: 20 }],
  }, (v, s, say) => {
    const rate = q => 30 + 20 * q / 100, national = (v.a + v.b) / 2;
    [['A raw average', rate(v.a), 'fill-trt'], ['B raw average', rate(v.b), 'fill-trt'], ['A simulated', rate(national), 'fill-est'], ['B simulated', rate(national), 'fill-est']].forEach(([name, x, cls], i) => {
      const y = 6 + i * 31; text(s, 8, y + 15, name, 'mut'); rect(s, 92, y, x * 4.4, 22, cls); text(s, 98 + x * 4.4, y + 15, fix(x, 1) + '%'); });
    say([['Gap in raw averages', fix(rate(v.a) - rate(v.b), 1) + ' points'], ['Gap after simulating', '0 points: the laws are the same', true]]);
  });

  widget('9.1', 'Play: when benefits run out', 'A stylised sketch of the German exit rates, not the study’s data. Move the month benefits end and watch the jump move with the rule.', {
    height: 185, controls: [{ id: 'm', label: 'Benefits run out at month', min: 6, max: 22, value: 12 }],
  }, (v, s, say) => {
    const base = m => 4 + 8 * Math.exp(-(m - 1) / 6), h = m => base(m) + (m === v.m ? 3 : m === v.m - 1 || m === v.m + 1 ? 0.8 : 0);
    const X = m => 34 + (m - 1) / 23 * 306, Y = y => 155 - y / 14 * 135;
    axes(s, 155, 'Months unemployed', 'Monthly exit rate');
    curve(s, Array.from({ length: 24 }, (_, i) => [X(i + 1), Y(h(i + 1))]), 'trt');
    line(s, X(v.m), Y(h(v.m)), X(v.m), 155, 'rule'); text(s, X(v.m), 169, String(v.m), '', 'middle'); text(s, X(1), 169, '1', 'mut', 'middle'); text(s, X(24), 169, '24', 'mut', 'middle');
    say([['Jump at month ' + v.m, 'the response to the rule'], ['Falls back afterwards', 'most had no job within reach', true]]);
  });
  }

  if (topic === 5) {
  widget('steeper', 'A steeper pension profile', 'Notice that the two lines cross at the pivot age: everyone retiring before it loses, everyone after it gains.', {
    height: 235, controls: [{ id: 'k', label: 'How much steeper', min: 0, max: 10, value: 6 }],
  }, (v, s, say) => {
    const X = a => 34 + (a - 56) / 14 * 306, Y = y => 195 - y * 1.6, old = a => 30 + (a - 56) * 4.5, neu = a => old(a) + (a - 63) * v.k * 0.45;
    axes(s, 195, 'Retirement age', 'Lifetime pension value');
    line(s, X(56), Y(old(56)), X(70), Y(old(70)), 'ctl'); line(s, X(56), Y(neu(56)), X(70), Y(neu(70)), 'est'); dot(s, X(63), Y(old(63)));
    for (const a of [56, 63, 70]) text(s, X(a), 208, a === 63 ? '63 (pivot)' : String(a), 'mut', 'middle');
    text(s, X(70), Y(old(70)) + 15, 'Old', '', 'end'); if (v.k) text(s, X(70) - 4, Y(neu(70)) - 7, 'New', '', 'end');
    text(s, X(59), 185, v.k ? 'early: lose' : '', 'mut', 'middle'); text(s, X(67.5), 185, v.k ? 'late: gain' : '', 'mut', 'middle');
    legend(s, 231, [['ctl', 'Old profile'], ['est', 'New, steeper']]);
    say([['Retire before the pivot', v.k ? 'lose' : 'no change'], ['Retire after it', v.k ? 'gain' : 'no change'], ['Average generosity', 'unchanged (schematic)', true]]);
  });

  widget('retire', 'Consumption by retirement age in Sweden', 'Notice that consumption does not rise from 61–63 to 64–65: the overall gradient is flat or slightly reversed there.', {
    height: 235,
  }, (v, s) => {
    const Y = d => 150 - d * 6;
    line(s, 34, 20, 34, 200, 'axis'); line(s, 34, Y(0), 340, Y(0), 'axis');
    text(s, 38, 14, 'Consumption relative to normal retirees', 'mut');
    [['56–60', -5, '−5%'], ['61–63', 3, '+3%'], ['64–65', 0, 'reference'], ['66–69', 10, '+10 to 20%']].forEach(([n, d, lab], i) => {
      const x = 58 + i * 72;
      if (d) rect(s, x, Math.min(Y(d), Y(0)), 44, Math.abs(d) * 6, 'fill-trt'); else line(s, x, Y(0), x + 44, Y(0), 'mark');
      if (i === 3) { line(s, x + 22, Y(20), x + 22, Y(10), 'mark'); line(s, x + 10, Y(20), x + 34, Y(20), 'mark'); } // range: bar to 10%, whisker to 20%
      text(s, x + 22, i === 3 ? Y(20) - 6 : d < 0 ? Y(d) + 14 : Y(d) - 6, lab, '', 'middle');
      text(s, x + 22, 215, n, 'mut', 'middle');
    });
    line(s, 130, 104, 246, 104, 'rule'); text(s, 188, 98, 'flat or reversed', 'mut', 'middle');
    text(s, 340, 231, 'Retirement age group', 'mut', 'end');
  });

  widget('panels', 'Play: four pictures to know', 'Pick a panel. A and B are schematics; C and D use the note’s rounded numbers.', {
    height: 215, controls: [{ id: 'k', label: 'Panel B: how much steeper', min: 0, max: 10, value: 5 }],
    buttons: ['A', 'B', 'C', 'D'].map((n, i) => ['Panel ' + n, st => { st.panel = i; }]),
  }, (v, s, say, st) => {
    const p = st.panel || 0;
    if (p === 0) {
      axes(s, 170, '', 'Saving after a job switch');
      [['Employer adds', 60, 'fill-trt'], ['Total: active', 0, 'grey'], ['Total: passive', 60, 'fill-est']].forEach(([n, h, cls], i) => { const x = 60 + i * 100; rect(s, x, 170 - Math.max(h, 2) * 2, 50, Math.max(h, 2) * 2, cls); text(s, x + 25, 186, n, 'mut', 'middle'); });
      return say([['A', 'the jump in employer saving is mechanical'], ['The result', 'what total saving does', true]]);
    }
    if (p === 1) {
      const X = a => 34 + (a - 56) / 14 * 306, Y = y => 180 - y * 1.5, old = a => 30 + (a - 56) * 4.5, neu = a => old(a) + (a - 63) * v.k * 0.45;
      axes(s, 180, 'Retirement age', 'Lifetime pension value'); line(s, X(56), Y(old(56)), X(70), Y(old(70)), 'ctl'); line(s, X(56), Y(neu(56)), X(70), Y(neu(70)), 'est'); dot(s, X(63), Y(old(63)));
      text(s, X(63), 194, 'pivot age', 'mut', 'middle'); legend(s, 211, [['ctl', 'Before'], ['est', 'Steeper']]);
      return say([['Retire before the pivot', v.k ? 'lose' : 'no change'], ['Retire after it', v.k ? 'gain' : 'no change'], ['Average generosity', 'unchanged', true]]);
    }
    if (p === 2) {
      axes(s, 170, 'Retirement age', 'Consumption (normal = 100)');
      [['56–60', 95], ['61–63', 103], ['64–65', 100], ['66–69', 115]].forEach(([n, c], i) => { const x = 55 + i * 72, h = c * 1.2; rect(s, x, 170 - h, 46, h, i === 2 ? 'grey' : 'fill-trt'); text(s, x + 23, 164 - h, i === 3 ? '110–120' : String(c), '', 'middle'); text(s, x + 23, 184, n, 'mut', 'middle'); });
      return say([['Overall', 'later retirees consume more'], ['61–65', 'no upward gradient', true]]);
    }
    axes(s, 170, 'Steepen at age', 'Per krona moved (levels, γ = 4)');
    const Y = y => 170 - y * 185;
    [['60', 0.34], ['63', 0.28], ['65', 0.76]].forEach(([n, c], i) => { const x = 70 + i * 95; rect(s, x, Y(c), 50, c * 185, 'fill-est'); text(s, x + 25, Y(c) - 4, fix(c), '', 'middle'); text(s, x + 25, 184, n, 'mut', 'middle'); });
    line(s, 34, Y(0.15), 340, Y(0.15), 'mark dash'); text(s, 340, Y(0.15) - 4, 'gain 0.15', '', 'end');
    say([['Cost above gain', 'at all three ages'], ['Smallest gap', 'at 63', true]]);
  });

  widget('5.2', 'Play: one job switch', 'The new employer pays in more. Choose how many people are passive, and what passive savers do with the lower take-home pay.', {
    height: 115, controls: [{ id: 'd', label: 'Rise in employer contribution (% of pay)', min: 1, max: 10, value: 2 }, { id: 'p', label: 'Passive savers (%)', min: 0, max: 100, step: 5, value: 85 },
      { id: 'c', label: 'Passive savers who cut spending (%)', min: 0, max: 100, step: 1, value: 82 }],
  }, (v, s, say) => {
    const pension = v.d * v.p / 100, total = pension * v.c / 100;
    [['Employer adds', v.d, 'fill-trt'], ['Pension saving up', pension, 'fill-trt'], ['Total saving up', total, 'fill-est']].forEach(([n, x, cls], i) => { const y = 8 + i * 36; text(s, 8, y + 16, n, 'mut'); rect(s, 112, y, x / v.d * 200, 24, cls); text(s, 118 + x / v.d * 200, y + 16, fix(x, 1)); });
    say([['Pass-through to pension saving', pct(pension / v.d)], ['Pass-through to total saving', pct(total / v.d), true], ['Crowd-out', pct(1 - total / v.d)]]);
  });

  widget('5.5', 'Play: what a subsidy buys', '100 people each save £100 a year in a pension. Each active saver moves another £100 across from the bank.', {
    height: 0, controls: [{ id: 's', label: 'Subsidy per £100 saved (£)', min: 0, max: 40, value: 10 }, { id: 'a', label: 'Active savers out of 100', min: 0, max: 100, value: 15 }],
  }, (v, s, say) => {
    const moved = v.s ? v.a * 100 : 0, into = 10000 + moved, cost = into * v.s / 100;
    say([['Money going into pensions', gbp(into, 0)], ['Change in bank saving', gbp(-moved, 0)], ['New saving in total', '£0', true], ['Cost to the government', gbp(cost, 0)], ['Paid on saving that was already in pensions', gbp(100 * v.s, 0), true], ['Of that, to passive savers', gbp((100 - (v.s ? v.a : 0)) * v.s, 0)]]);
  });

  widget('8.7', 'Play: steepen or not?', 'The smoothing cost of moving 1 krona to later retirees (K Table 2, at γ = 4, rescaled) against the fiscal gain.', {
    height: 120, controls: [{ id: 'age', label: 'Steepen at age: 1 = 60, 2 = 63, 3 = 65', min: 1, max: 3, value: 2 }, { id: 'g', label: 'Risk aversion (γ)', min: 0.5, max: 6, step: 0.5, value: 4 },
      { id: 'f', label: 'Fiscal gain', min: 0.05, max: 0.4, step: 0.01, value: 0.15 }, { id: 'd', label: 'Measure by drops (insurance only)', check: true }],
  }, (v, s, say) => {
    const i = v.age - 1, cost = (v.d ? [0.21, 0.12, 0.14] : [0.34, 0.28, 0.76])[i] * v.g / 4, top = Math.max(cost, v.f);
    [['Smoothing cost', cost, 'fill-est'], ['Fiscal gain', v.f, 'fill-trt']].forEach(([n, x, cls], k) => { const y = 20 + k * 50; text(s, 8, y, n, 'mut'); rect(s, 8, y + 7, x / top * 300, 20, cls); text(s, 14 + x / top * 300, y + 22, fix(x)); });
    say([['Age', ['60', '63', '65'][i]], ['Net gain per krona', fix(v.f - cost)], ['Steepen?', v.f - cost > 0.005 ? 'yes' : v.f - cost < -0.005 ? 'no' : 'break-even', true]]);
  });

  widget('9.2', 'Play: progressive over a lifetime?', 'Both pay 10% of earnings for 40 years. The low earner earns 20 with a pension of 10; the high earner earns 50 with a pension of 14.', {
    height: 0, controls: [{ id: 'a', label: 'Pension age', min: 62, max: 72, value: 67 }, { id: 'l', label: 'Low earner dies at', min: 72, max: 95, value: 75 }, { id: 'h', label: 'High earner dies at', min: 72, max: 95, value: 87 }],
  }, (v, s, say) => {
    const low = 10 * Math.max(0, v.l - v.a) / 80, high = 14 * Math.max(0, v.h - v.a) / 200;
    say([['Pension ÷ earnings: low, high', '50%, 28%'], ['Years drawing: low, high', `${Math.max(0, v.l - v.a)}, ${Math.max(0, v.h - v.a)}`], ['Received ÷ paid in: low earner', fix(low)], ['Received ÷ paid in: high earner', fix(high)],
      ['Over a lifetime the system is', Math.abs(low - high) < 0.005 ? 'neutral' : low > high ? 'progressive' : 'regressive', true]]);
  });

  widget('10.2', 'Play: the pay-as-you-go budget', 'Contribution rate = pension relative to wages × retirees per worker.', {
    height: 70, controls: [{ id: 'r', label: 'Average pension (% of average wage)', min: 10, max: 80, value: 40 }, { id: 'd', label: 'Retirees per 100 workers', min: 10, max: 60, value: 20 }],
  }, (v, s, say) => {
    const t = v.r * v.d / 100;
    rect(s, 8, 24, 344, 26, 'grey'); rect(s, 8, 24, 3.44 * t, 26, 'fill-est'); text(s, 8, 16, 'Share of wages paid in: ' + fix(t, 1) + '%');
    say([['Contribution rate needed (t)', fix(t, 1) + '%', true], ['To hold t at 8%, pensions must be', fix(800 / v.d, 1) + '% of wages'], ['To hold t at 8%, retirees per 100 workers', fix(800 / v.r, 1)]]);
  });
  }

  if (topic === 6) {
  // Made-up numbers from the note: income 100, price 1, three families who spend 10%, 30% and 60% on school
  const Y0 = 100, SHARE = [0.1, 0.3, 0.6];
  const util = (a, c, e) => (1 - a) * Math.log(c) + a * Math.log(e);
  const span = (a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
  const frame = (s, xMax) => {
    const X = e => 34 + e / xMax * 306, Y = c => 190 - c / 130 * 175;
    axes(s, 190, 'School quality e', 'Other spending c');
    for (let x = 0; x <= xMax; x += 20) text(s, X(x), 203, x, 'mut', 'middle');
    for (const y of [50, 100]) text(s, 28, Y(y) + 4, y, 'mut', 'end');
    return { X, Y };
  };
  const hollow = (s, x, y) => s.append(sv('circle', { cx: x, cy: y, r: 4, class: 'cf-dot' }));
  const names = (s, X, Y, pts, dy = -7) => pts.forEach(([e, c], i) => text(s, X(e) + 3, Y(c) + dy, i + 1));
  const avg = xs => xs.reduce((t, x) => t + x, 0) / xs.length;
  const before = SHARE.map(a => [a * Y0, Y0 - a * Y0]);
  const voucherChoice = v => SHARE.map(a => { const e = Math.max(v, a * (Y0 + v)); return [e, Math.min(Y0, Y0 + v - e)]; });
  const list = pts => pts.map(p => fix(p[0], 0)).join(', ');

  widget('edu-free', 'A. A free school adds one point', 'Notice that family 2 moves left, to less schooling, because the free point beats their old private choice. Made-up numbers [practice].', {
    height: 245, controls: [{ id: 'q', label: 'Free school quality', min: 5, max: 50, value: 20 }],
  }, (v, s, say) => {
    const q = v.q, { X, Y } = frame(s, 120);
    const after = SHARE.map((a, i) => util(a, Y0, q) > util(a, before[i][1], before[i][0]) ? [q, Y0] : before[i]);
    line(s, X(0), Y(Y0), X(Y0), Y(0), 'trt');
    line(s, X(0), Y(Y0), X(q), Y(Y0), 'mark dash'); line(s, X(q), Y(Y0), X(q), Y(Y0 - q), 'mark dash');
    // family 2's indifference curve through the old choice
    const a = SHARE[1], U = util(a, before[1][1], before[1][0]);
    curve(s, span(5, 110).map(e => [e, Math.exp((U - a * Math.log(e)) / (1 - a))]).filter(p => p[1] <= 128).map(p => [X(p[0]), Y(p[1])]), 'est');
    before.forEach(([e, c]) => hollow(s, X(e), Y(c)));
    after.forEach(([e, c]) => dot(s, X(e), Y(c)));
    dot(s, X(q), Y(Y0)); text(s, X(q) + 7, Y(Y0) - 5, 'free school', 'mut');
    names(s, X, Y, before, 14);
    legend(s, 232, [['trt', 'Private budget'], ['mark dash', 'With free school'], ['est', 'Family 2']]);
    say([['Quality before (families 1, 2, 3)', list(before)], ['Quality after', list(after), true], ['Average quality', `${fix(avg(before.map(p => p[0])), 0)} → ${fix(avg(after.map(p => p[0])), 0)}`], ['Public cost', fix(q * after.filter(p => p[1] === Y0).length, 0)]]);
  });

  widget('edu-voucher', 'B. A voucher shifts the whole line', 'Notice that the new line is parallel to the old one, so every family moves right (hollow dot to solid dot). Made-up numbers [practice].', {
    height: 245, controls: [{ id: 'v', label: 'Voucher value', min: 0, max: 40, value: 20 }],
  }, (v, s, say) => {
    const q = v.v, { X, Y } = frame(s, 140), after = voucherChoice(q);
    line(s, X(0), Y(Y0), X(Y0), Y(0), 'ctl dash');
    line(s, X(0), Y(Y0), X(q), Y(Y0), 'trt'); line(s, X(q), Y(Y0), X(Y0 + q), Y(0), 'trt');
    before.forEach(([e, c], i) => { line(s, X(e), Y(c), X(after[i][0]), Y(after[i][1]), 'rule'); hollow(s, X(e), Y(c)); });
    after.forEach(([e, c]) => dot(s, X(e), Y(c)));
    names(s, X, Y, after);
    legend(s, 232, [['ctl dash', 'Before'], ['trt', 'With voucher']]);
    say([['Quality before (families 1, 2, 3)', list(before)], ['Quality after', list(after), true], ['Average quality', fix(avg(after.map(p => p[0])), 0)], ['Public cost', fix(3 * q, 0)]]);
  });

  widget('edu-subsidy', 'C. A subsidy pivots the line', 'Notice that the lines cross: low spenders do better under the voucher, high spenders under the subsidy. The voucher is worth 20. Made-up numbers [practice].', {
    height: 245, controls: [{ id: 's', label: 'Subsidy (% of price)', min: 0, max: 45, step: 2.5, value: 37.5 }],
  }, (v, s, say) => {
    const sub = v.s / 100, p = 1 - sub, { X, Y } = frame(s, 180), vou = voucherChoice(20);
    const after = SHARE.map(a => [a * Y0 / p, Y0 - a * Y0]);
    line(s, X(0), Y(Y0), X(Y0), Y(0), 'ctl dash');
    line(s, X(0), Y(Y0), X(20), Y(Y0), 'trt'); line(s, X(20), Y(Y0), X(Y0 + 20), Y(0), 'trt');
    line(s, X(0), Y(Y0), X(Y0 / p), Y(0), 'est');
    vou.forEach(([e, c]) => dot(s, X(e), Y(c)));
    after.forEach(([e, c]) => s.append(sv('circle', { cx: X(e), cy: Y(c), r: 4, class: 'est-dot' })));
    after.forEach(([e, c], i) => text(s, X(e) + 2, Y(c) - (i ? 7 : 19), i + 1));   // family 1 sits above the flat voucher line
    legend(s, 232, [['ctl dash', 'Before'], ['trt', 'Voucher'], ['est', 'Subsidy']]);
    say([['Voucher: quality (families 1, 2, 3)', list(vou)], ['Subsidy: quality', list(after), true], ['Average: voucher, subsidy', `${fix(avg(vou.map(x => x[0])), 0)}, ${fix(avg(after.map(x => x[0])), 0)}`], ['Public cost: voucher, subsidy', `60, ${fix(after.reduce((t, x) => t + sub * x[0], 0), 0)}`]]);
  });

  widget('edu-spence', 'D. Signalling: only the able climb the step', 'Notice that the less able (steep line) gain nothing by reaching the step at 4 years, while the able (flat line) gain. Made-up numbers [practice].', {
    height: 245, controls: [{ id: 'e', label: 'Years required for the high wage', min: 1, max: 12, value: 4 }],
  }, (v, s, say) => {
    const need = v.e, X = x => 34 + x / 12 * 306, Y = w => 190 - (w - 20) / 45 * 175;
    axes(s, 190, 'Years of education', 'Wage');
    for (let x = 0; x <= 12; x += 2) text(s, X(x), 203, x, 'mut', 'middle');
    for (const w of [30, 40, 50]) text(s, 28, Y(w) + 4, w, 'mut', 'end');
    line(s, X(0), Y(30), X(need), Y(30), 'mark'); line(s, X(need), Y(30), X(need), Y(50), 'rule'); line(s, X(need), Y(50), X(12), Y(50), 'mark');
    const ray = (k, cls) => { const end = Math.min(12, 35 / k); line(s, X(0), Y(30), X(end), Y(30 + k * end), cls); };
    ray(5, 'est'); ray(2, 'trt');
    dot(s, X(need), Y(50)); line(s, X(need), Y(30), X(need), 190, 'rule');
    legend(s, 232, [['mark', 'Wage offered'], ['est', 'Less able'], ['trt', 'Able']]);
    const low = 50 - 5 * need, high = 50 - 2 * need;
    say([['Less able: net if they copy (against 30)', fix(low, 0)], ['Able: net if they study (against 30)', fix(high, 0)], ['Types separate?', low <= 30 && high >= 30 ? 'yes' : low > 30 ? 'no: everyone copies' : 'no: not worth it for anyone', true], ['Able against average pay of 40', fix(high - 40, 0)]]);
  });
  }

  if (/^Lecture 8:/.test(document.querySelector('header h1').textContent)) {
  const money = v => gbp(v, 0);
  widget('eti', 'Play: the revenue you lose is the extra deadweight loss', 'Notice that the strip the Treasury loses (dB) joins the deadweight loss triangle. Average income is £40,000; the money figures are first-order approximations.', {
    height: 232, controls: [{ id: 't', label: 'Tax rate now (%)', min: 10, max: 70, value: 50 }, { id: 'd', label: 'Rise (points)', min: 1, max: 15, value: 10 }, { id: 'e', label: 'ETI (ε)', min: 0, max: 1, step: 0.05, value: 0.5 }],
    buttons: [['The worked example', { t: 50, d: 1, e: 0.25 }]],
  }, (v, s, say) => {
    const t = v.t / 100, d = v.d / 100, e = v.e, z = 40000, dM = z * d, lost = t / (1 - t) * e * z * d;
    const n = 1 - t, n2 = n - d;
    // Supply as a share of today's income: 1 at 1 − τ, with slope set by the elasticity
    const supply = p => 1 - e * (n - p) / n, z2 = supply(n2), z0 = supply(1);
    const wide = Math.max(1.5, z0) * 1.06, X = q => 34 + q / wide * 306, Y = p => 190 - p * 160;
    rect(s, X(0), Y(n), X(z2) - X(0), Y(n2) - Y(n), 'fill-trt'); rect(s, X(z2), Y(1), X(1) - X(z2), Y(n) - Y(1), 'loss');
    poly(s, [[X(1), Y(1)], [X(z0), Y(1)], [X(1), Y(n)]], 'grey');
    line(s, 34, 190, 340, 190, 'axis'); line(s, 34, 16, 34, 190, 'axis');
    line(s, 34, Y(1), 340, Y(1), 'mark'); line(s, 34, Y(n), X(1), Y(n), 'mark'); line(s, 34, Y(n2), X(z2), Y(n2), 'mark dash');
    const low = Math.max(0, n2 - 0.08);
    line(s, X(supply(low)), Y(low), X(z0), Y(1), 'trt');
    line(s, X(1), Y(n), X(1), 190, 'rule'); line(s, X(z2), Y(n2), X(z2), 190, 'rule');
    text(s, 28, Y(1) + 4, '1', 'mut', 'end'); text(s, 28, Y(n) + 1, '1−τ', 'mut', 'end');
    text(s, X(1) + 2, 203, 'z', '', 'middle'); if (X(1) - X(z2) > 9) text(s, X(z2) - 2, 203, 'z′', '', 'middle');
    text(s, (X(0) + X(z2)) / 2, (Y(n) + Y(n2)) / 2 + 4, 'dM', '', 'middle');
    if (X(1) - X(z2) > 14) text(s, (X(z2) + X(1)) / 2, (Y(1) + Y(n)) / 2, 'dB', '', 'middle');
    text(s, 4, 10, 'Net-of-tax rate, 1 − τ', 'mut'); text(s, 340, 216, 'Taxable income, z', 'mut', 'end');
    legend(s, 229, [['fill-trt', 'dM gained', 1], ['loss', 'dB lost', 1], ['grey', 'DWL triangle', 1], ['trt', 'Supply']]);
    say([['Mechanical gain per person (dM)', money(dM)], ['Lost through behaviour (dB)', money(lost)], ['Net revenue', money(dM - lost)], ['Extra deadweight loss', money(lost), true], ['Share of the mechanical gain lost', pct(lost / dM)]]);
  });

  widget('laffer', 'Play: the Laffer curve', 'Notice where the hump peaks, and that a bigger ε or α moves the peak left. The curve’s shape, τ(1 − τ)^(αε), is illustrative; revenue is scaled so the peak is 100.', {
    height: 232, controls: [{ id: 'a', label: 'Pareto parameter (α)', min: 1, max: 3.5, step: 0.1, value: 2 }, { id: 'e', label: 'ETI (ε)', min: 0, max: 1, step: 0.05, value: 0.5 }],
    buttons: [['ETI 0.2', { a: 2, e: 0.2 }], ['ETI 0.5', { a: 2, e: 0.5 }]],
  }, (v, s, say) => {
    const k = v.a * v.e, star = 1 / (1 + k), f = t => t * (1 - t) ** k, top = f(star);
    const X = t => 34 + t * 306, Y = r => 190 - r * 1.55;
    line(s, 34, 190, 340, 190, 'axis'); line(s, 34, 16, 34, 190, 'axis');
    curve(s, Array.from({ length: 201 }, (_, i) => [X(i / 200), Y(100 * f(i / 200) / top)]), 'est');
    line(s, X(star), Y(100), X(star), 190, 'rule'); dot(s, X(star), Y(100));
    text(s, X(star), Y(100) - 9, 'peak ' + pct(star), '', 'middle');
    for (const t of [0, 0.25, 0.5, 0.75, 1]) text(s, X(t), 203, t * 100 + '%', 'mut', 'middle');
    for (const r of [50, 100]) text(s, 28, Y(r) + 4, String(r), 'mut', 'end');
    text(s, 4, 10, 'Revenue (index)', 'mut'); text(s, 340, 219, 'Top tax rate, τ', 'mut', 'end');
    say([['Revenue-maximising rate, 1/(1 + αε)', pct(star), true], ['Left of the peak', 'a rise raises revenue'], ['Right of the peak', 'a rise loses revenue']]);
  });

  widget('3.5', 'Play: where is the peak?', 'Top-bracket Laffer rate τ* = 1 / (1 + αε). The coloured line is your α; the dashed lines are α = 1 (flat tax) and α = 3.5.', {
    height: 215, controls: [{ id: 'e', label: 'ETI (ε)', min: 0, max: 1, step: 0.05, value: 0.5 }, { id: 'a', label: 'Pareto parameter (α)', min: 1, max: 3.5, step: 0.1, value: 2 }, { id: 't', label: 'Actual total marginal rate (%)', min: 20, max: 90, value: 45 }],
    buttons: [['UK, income tax only', { a: 2, t: 45 }], ['UK, everything in', { a: 2, t: 62 }]],
  }, (v, s, say) => {
    const star = (e, a) => 1 / (1 + a * e), X = e => 34 + e * 306, Y = r => 180 - r * 160;
    axes(s, 180, 'ETI (ε)', 'Revenue-maximising rate');
    for (const [a, cls] of [[1, 'rule'], [3.5, 'rule'], [v.a, 'est']]) curve(s, Array.from({ length: 41 }, (_, i) => [X(i / 40), Y(star(i / 40, a))]), cls);
    line(s, 34, Y(v.t / 100), 340, Y(v.t / 100), 'ctl dash'); dot(s, X(v.e), Y(star(v.e, v.a)));
    for (const r of [0.5, 1]) text(s, 28, Y(r) + 4, r * 100 + '%', 'mut', 'end');
    text(s, X(0), 194, '0', 'mut', 'middle'); text(s, X(0.5), 194, '0.5', 'mut', 'middle'); text(s, X(1), 194, '1', 'mut', 'middle');
    legend(s, 211, [['est', 'τ* for your α'], ['ctl', 'Actual rate']]);
    const r = star(v.e, v.a), gap = v.t / 100 - r;
    say([['Revenue-maximising rate', pct(r), true], ['Share of a small rise lost to behaviour', pct(v.t / (100 - v.t) * v.e * v.a)], ['The actual rate is', Math.abs(gap) < 0.006 ? 'about at the peak' : gap < 0 ? 'below the peak' : 'past the peak', true]]);
  });

  widget('6.5', 'Play: a trend in top incomes', 'The simple estimate assumes the top share would have stayed flat. The reform moves the net-of-tax rate by about 29%, as TRA86 did.', {
    height: 228, controls: [{ id: 'e', label: 'True ETI', min: 0, max: 1, step: 0.05, value: 0.4 }, { id: 'g', label: 'Top share trend without reform (% a year)', min: -2, max: 6, step: 0.5, value: 3 }, { id: 'n', label: 'Years from before to after', min: 1, max: 6, value: 3 }, { id: 'r', label: 'The reform is a tax rise instead', check: true }],
  }, (v, s, say) => {
    const dn = v.r ? -0.255 : 0.255, g = v.g / 100, jump = v.e * dn, est = v.e + g * v.n / dn;
    const X = t => 34 + (t + 4) / 10 * 306, Y = y => 105 - y * 150;
    axes(s, 180, 'Years', 'log top income share');
    curve(s, [[X(-4), Y(-4 * g)], [X(0), Y(0)], [X(v.n), Y(g * v.n + jump)]], 'trt');
    line(s, X(0), Y(0), X(v.n), Y(g * v.n), 'est dash'); line(s, X(0), Y(0), X(v.n), Y(0), 'mark dash');
    line(s, X(0), 20, X(0), 180, 'rule'); text(s, X(0), 194, 'reform', 'mut', 'middle'); dot(s, X(v.n), Y(g * v.n + jump));
    legend(s, 222, [['trt', 'Actual'], ['est', 'No reform'], ['mark', 'Assumed flat']]);
    say([['True ETI', fix(v.e)], ['What the simple estimate says', fix(est), true], ['Bias', Math.abs(est - v.e) < 0.005 ? 'none' : est > v.e ? 'upwards' : 'downwards', true]]);
  });

  widget('7.3', 'Play: when the control group is treated too', 'Both groups get a tax cut. The estimate divides the gap in income growth by the gap in tax changes.', {
    height: 0, controls: [{ id: 'a', label: 'ETI of the more-treated group', min: 0, max: 1, step: 0.05, value: 0.5 }, { id: 'b', label: 'ETI of the comparison group', min: 0, max: 1, step: 0.05, value: 0 }, { id: 'k', label: 'Comparison cut, as % of the treated cut', min: 0, max: 90, step: 5, value: 50 }],
  }, (v, s, say) => {
    const k = v.k / 100, est = (v.a - k * v.b) / (1 - k);
    say([['True ETI of the treated group', fix(v.a)], ['DiD estimate', fix(est), true], ['The estimate is', Math.abs(est - v.a) < 0.005 ? 'right' : est > v.a ? 'too high' : 'too low', true]]);
  });

  widget('9.2', 'Play: bunching at a kink', 'People who would have earned just above the £50,270 threshold stop at it. A bigger ETI or a bigger jump pulls them from further up.', {
    height: 200, controls: [{ id: 'e', label: 'ETI (ε)', min: 0, max: 1, step: 0.05, value: 0.3 }, { id: 't', label: 'Rate below the threshold (%)', min: 0, max: 50, value: 20 }, { id: 'j', label: 'Jump in the rate (points)', min: 0, max: 30, value: 20 }],
  }, (v, s, say) => {
    const k = 50270, rel = v.e * (v.j / 100) / (1 - v.t / 100), dz = rel * k;
    const f = z => Math.exp(-(((z - 40000) / 17000) ** 2) / 2), X = z => 34 + (z - 15000) / 75000 * 306, Y = y => 170 - y * 110;
    const span = (a, b) => Array.from({ length: 31 }, (_, i) => a + (b - a) * i / 30);
    if (dz > 0) poly(s, [[X(k), 170], ...span(k, k + dz).map(z => [X(z), Y(f(z))]), [X(k + dz), 170]], 'loss');
    axes(s, 170, 'Taxable income', 'Number of people');
    curve(s, span(15000, k).map(z => [X(z), Y(f(z))]), 'trt');
    curve(s, span(k, 90000).map(z => [X(z), Y(f(z + dz))]), 'trt');
    curve(s, span(k, 90000).map(z => [X(z), Y(f(z))]), 'rule');
    if (dz > 0) rect(s, X(k) - 3, Y(f(k) + Math.min(0.55, rel * 2.5)), 6, 170 - Y(f(k) + Math.min(0.55, rel * 2.5)), 'fill-est');
    text(s, X(k), 184, 'z*', '', 'middle');
    say([['Furthest person who moves down (dz*)', money(dz), true], ['As a share of the threshold', fix(rel * 100, 1) + '%'], ['Bunching', dz > 0 ? 'a spike at the threshold' : 'none', true]]);
  });
  }

  if (/^Lecture 7:/.test(document.querySelector('header h1').textContent)) {
  const span = (a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
  const ticks = (s, X, Y, xs, ys, fx = x => x, fy = y => y) => {
    for (const x of xs) text(s, X(x), Y(0) + 13, fx(x), 'mut', 'middle');
    for (const y of ys) text(s, 28, Y(y) + 4, fy(y), 'mut', 'end');
  };

  widget('taxrise', 'Play: substitution and income effects', 'Notice that A to B (substitution) and B to C (income) pull hours in opposite directions. Utility is ln c + ln(16 − h), giving the worked example.', {
    height: 245, controls: [{ id: 'n', label: 'Net wage after the tax change (£)', min: 4, max: 14, step: 0.5, value: 6 }, { id: 'y', label: 'Income without working (£)', min: 0, max: 60, step: 5, value: 20 }],
    buttons: [['A tax rise (£10 to £6)', { n: 6, y: 20 }], ['A tax cut (£10 to £14)', { n: 14, y: 20 }]],
  }, (v, s, say) => {
    const n = v.n, y = v.y, best = w => Math.max(0, 8 - y / (2 * w));
    const hA = best(10), cA = 10 * hA + y, KA = cA * (16 - hA), hB = Math.max(0, 16 - Math.sqrt(KA / n)), cB = KA / (16 - hB);
    const hC = best(n), cC = n * hC + y, KC = cC * (16 - hC);
    const X = h => 34 + h / 12 * 306, Y = c => 190 - c / 180 * 175;
    axes(s, 190, 'Hours worked h', 'Consumption c'); ticks(s, X, Y, [0, 4, 8, 12], [50, 100, 150]);
    const ic = (K, cls) => curve(s, span(0, 12).filter(h => K / (16 - h) <= 180).map(h => [X(h), Y(K / (16 - h))]), cls);
    ic(KA, 'trt'); ic(KC, 'est');
    // budget lines stop at the edges of the plot
    const budget = (c0, slope, cls) => { const from = Math.max(0, -c0 / slope), to = Math.min(11, (180 - c0) / slope); if (to > from) line(s, X(from), Y(c0 + slope * from), X(to), Y(c0 + slope * to), cls); };
    budget(y, 10, 'mark'); budget(y, n, 'mark dash'); budget(cB - n * hB, n, 'rule');
    for (const [h, c, name, dx] of [[hA, cA, 'A', -12], [hB, cB, 'B', -12], [hC, cC, 'C', 6]]) { line(s, X(h), Y(c), X(h), 190, 'rule'); dot(s, X(h), Y(c)); text(s, X(h) + dx, Y(c) + (name === 'C' ? 12 : -5), name); }
    for (const [from, to, name, yy] of [[hA, hB, 'substitution', 168], [hB, hC, 'income', 183]]) {
      if (Math.abs(to - from) < 0.2) continue;
      line(s, X(from), Y(0) - (190 - yy) + 3, X(to), Y(0) - (190 - yy) + 3, 'ctl'); dot(s, X(to), yy + 3);
      text(s, (X(from) + X(to)) / 2, yy, name, 'mut', 'middle');
    }
    legend(s, 232, [['mark', 'Old budget'], ['mark dash', 'New budget'], ['trt', 'Old u'], ['est', 'New u']]);
    const r1 = h => Math.round(h * 10) / 10; // so the rows add up as in the note
    const signed = d => (d > 0.005 ? '+' : '') + fix(d, 1) + ' hours';
    say([['Substitution effect (A to B)', signed(r1(hB) - r1(hA))], ['Income effect (B to C)', signed(r1(hC) - r1(hB))], ['Total change in hours', signed(r1(hC) - r1(hA)), true]]);
  });

  widget('3.3', 'Play: the deadweight loss triangle', 'Straight-line labour supply with a fixed wage of 1. The triangle is the total loss; the strip is what 5 more points of tax would add.', {
    height: 232, controls: [{ id: 't', label: 'Tax rate (%)', min: 0, max: 60, value: 30 }, { id: 'e', label: 'Elasticity (ε)', min: 0, max: 1, step: 0.05, value: 0.4 }],
    buttons: [['Tax of 20%', { t: 20 }], ['Double it to 40%', { t: 40 }]],
  }, (v, s, say) => {
    const t = v.t / 100, e = v.e, H = p => 1 - e * (1 - p), X = h => 34 + h / 1.1 * 306, Y = p => 190 - p * 160;
    const t2 = Math.min(0.99, t + 0.05), dwl = x => e * x * x / 2;
    axes(s, 190, 'Hours', 'Wage');
    poly(s, [[X(H(1 - t2)), Y(1 - t2)], [X(H(1 - t2)), Y(1)], [X(H(1 - t)), Y(1)], [X(H(1 - t)), Y(1 - t)]], 'grey');
    poly(s, [[X(H(1 - t)), Y(1 - t)], [X(H(1 - t)), Y(1)], [X(H(1)), Y(1)]], 'loss');
    line(s, 34, Y(1), 340, Y(1), 'mark'); line(s, 34, Y(1 - t), X(H(1 - t)), Y(1 - t), 'mark dash');
    curve(s, span(0, 1.08).map(p => [X(H(p)), Y(p)]), 'trt'); line(s, X(H(1 - t)), Y(1), X(H(1 - t)), 190, 'rule');
    text(s, 28, Y(1) + 4, 'w', 'mut', 'end'); text(s, 38, Y(1 - t) + 13, '(1−τ)w', 'mut');
    legend(s, 228, [['trt', 'Labour supply'], ['loss', 'Loss now', 1], ['grey', 'Added by +5 points', 1]]);
    say([['Loss per lost hour (τw)', pct(t)], ['Total loss, as a share of no-tax earnings', pct(dwl(t))], ['Extra loss from 5 more points', pct(dwl(t2) - dwl(t)), true]]);
  });

  widget('fixedcost', 'Play: a fixed cost of work', 'Other income £40; dislike of work is θh²/2. Ann has θ = 2 and Bea θ = 2.5. Try raising the wage or cutting the cost.', {
    height: 245, controls: [{ id: 'w', label: 'Net wage (£)', min: 8, max: 14, step: 0.5, value: 10 }, { id: 'f', label: 'Fixed cost of working (£)', min: 0, max: 35, value: 22 }, { id: 'k', label: 'Dislike of work (θ)', min: 1.5, max: 4, step: 0.1, value: 2.5 }],
    buttons: [['Ann', { w: 10, f: 22, k: 2 }], ['Bea', { w: 10, f: 22, k: 2.5 }], ['Bea at £11', { w: 11, f: 22, k: 2.5 }], ['Bea, cost cut to £19', { w: 10, f: 19, k: 2.5 }]],
  }, (v, s, say) => {
    const w = v.w, F = v.f, k = v.k, h = w / k, gain = w * w / (2 * k), works = gain > F, u = 40 - F + w * h - k * h * h / 2;
    const X = q => 34 + q / 10 * 306, Y = c => 190 - c / 150 * 175;
    axes(s, 190, 'Hours worked h', 'Consumption c'); ticks(s, X, Y, [0, 2, 4, 6, 8, 10], [40, 80, 120]);
    const ic = (base, cls) => curve(s, span(0, 10).filter(q => base + k * q * q / 2 <= 150).map(q => [X(q), Y(base + k * q * q / 2)]), cls);
    ic(40, 'trt'); ic(u, 'est');
    line(s, X(0), Y(40 - F), X(8), Y(40 - F + w * 8), 'mark'); line(s, X(0), Y(40), X(0), Y(40 - F), 'est');
    dot(s, X(0), Y(40)); line(s, X(h), Y(40 - F + w * h), X(h), 190, 'rule'); dot(s, X(h), Y(40 - F + w * h));
    legend(s, 232, [['trt', 'Not working'], ['est', 'Best job'], ['mark', 'Budget']]);
    say([['Best hours if working', fix(h, 1)], ['Gain before the fixed cost', gbp(gain, 1)], ['Fixed cost', gbp(F, 0)], ['Chooses', works ? 'to work ' + fix(h, 1) + ' hours' : 'not to work', true]]);
  });

  widget('4.5', 'Play: the participation tax rate', 'Small taxes stack up. The defaults are the worked example.', {
    height: 0, controls: [{ id: 'i', label: 'Income and worker payroll tax (%)', min: 0, max: 60, value: 30 }, { id: 'b', label: 'Benefits lost (%)', min: 0, max: 60, value: 20 }, { id: 'f', label: 'Employer payroll tax (%)', min: 0, max: 40, value: 25 }, { id: 'c', label: 'Consumption tax (%)', min: 0, max: 30, value: 25 }],
    buttons: [['No benefits lost', { b: 0 }]],
  }, (v, s, say) => {
    const top = 1 - (v.i + v.b) / 100, bottom = (1 + v.f / 100) * (1 + v.c / 100);
    say([['Kept from £1 of pay', fix(top)], ['Divided by', fix(bottom, 3)], ['Share of the job’s cost that becomes consumption', pct(top / bottom)], ['Participation tax rate', pct(1 - top / bottom), true]]);
  });

  widget('credit', 'Play: move along the credit', 'Notice the labels at the top: hours of someone already there are ambiguous in the phase-in (?) and fall (↓) on the plateau and in the phase-out.', {
    height: 240, controls: [{ id: 'z', label: 'Earnings (£)', min: 0, max: 45000, step: 500, value: 20000 }, { id: 'r', label: 'Phase-out rate (%)', min: 10, max: 50, step: 2, value: 20 }],
    buttons: [['Phase-in', { z: 5000 }], ['Plateau', { z: 12000 }], ['Phase-out', { z: 20000 }]],
  }, (v, s, say) => {
    const r = v.r / 100, end = 15000 + 4000 / r, z = v.z;
    const credit = x => x <= 10000 ? 0.4 * x : x <= 15000 ? 4000 : Math.max(0, 4000 - r * (x - 15000));
    const X = x => 34 + x / 57000 * 306, Y = x => 185 - x / 57000 * 170;
    axes(s, 185, 'Earnings (£000)', 'Take-home (£000)'); ticks(s, X, Y, [0, 10000, 20000, 30000, 40000, 50000], [20000, 40000], x => x / 1000, x => x / 1000);
    line(s, X(0), Y(0), X(55000), Y(55000), 'mark');
    curve(s, [0, 10000, 15000, end, 55000].sort((a, b) => a - b).map(x => [X(x), Y(x + credit(x))]), 'est');
    for (const x of [10000, 15000, end]) line(s, X(x), 20, X(x), 185, 'rule');
    for (const [a, b, name, dir] of [[0, 10000, 'in', '?'], [10000, 15000, 'flat', '↓'], [15000, end, 'phase-out', '↓']]) {
      const mid = (X(a) + X(b)) / 2; text(s, mid, 32, name, 'mut', 'middle'); text(s, mid, 47, dir, '', 'middle');
    }
    line(s, X(z), Y(z + credit(z)), X(z), 185, 'rule'); dot(s, X(z), Y(z + credit(z)));
    legend(s, 227, [['mark', 'No credit'], ['est', 'With credit']]);
    const [region, keep, sub, inc, total] = z < 10000 ? ['Phase-in', 1.4, 'more work', 'less work', 'ambiguous'] : z < 15000 ? ['Plateau', 1, 'none', 'less work', 'fall']
      : z < end ? ['Phase-out', 1 - r, 'less work', 'less work', 'fall'] : ['Beyond the cut-off', 1, 'only if they cut hours to claim', '', 'fall or no change'];
    say([['Region', region, true], ['Credit', '£' + Math.round(credit(z)).toLocaleString('en-GB')], ['Kept from the next £1', '£' + keep.toFixed(2)], ['Substitution effect', sub], ...(inc ? [['Income effect', inc]] : []), ['Hours', total, true], ['Credit is gone at', '£' + Math.round(end).toLocaleString('en-GB')]]);
  });

  widget('controls', 'Play: which control group?', 'Eissa and Liebman’s estimates of the effect on participation, with confidence intervals. Blue compares with women without children, orange with better-educated mothers.', {
    height: 215, controls: [{ id: 'z', label: 'Interval width (standard errors)', min: 1, max: 2.6, step: 0.02, value: 1.96 }, { id: 'm', label: 'Show only the mothers-as-control rows', check: true }],
    buttons: [['90%', { z: 1.64 }], ['95%', { z: 1.96 }], ['99%', { z: 2.58 }]],
  }, (v, s, say) => {
    const rows = [['All, vs no kids', 2.4, 0.6, 0], ['< high school, vs no kids', 4.1, 1.9, 0], ['< high school, vs mothers', 0.9, 1.5, 1], ['High school, vs no kids', 2.5, 0.9, 0], ['High school, vs mothers', 1.4, 1.1, 1]].filter(r => !v.m || r[3]);
    const X = x => 160 + (x + 3) / 13 * 190;
    for (const x of [-2, 0, 2, 4, 6, 8]) { line(s, X(x), 8, X(x), 180, x ? 'axis' : 'mark'); text(s, X(x), 194, fix(x), 'mut', 'middle'); }
    rows.forEach(([name, b, se, m], i) => {
      const y = 24 + i * 34, cls = m ? 'est' : 'trt';
      text(s, 0, y + 4, name); line(s, X(b - v.z * se), y, X(b + v.z * se), y, cls); dot(s, X(b), y); text(s, X(b), y - 7, fix(b, 1), 'mut', 'middle');
    });
    text(s, 350, 209, 'Percentage points', 'mut', 'end');
    const clear = rows.filter(([, b, se]) => b - v.z * se > 0).length;
    say([['Intervals that exclude zero', clear + ' of ' + rows.length, true]]);
  });

  widget('7.3', 'Play: points or percentages?', 'The defaults are the raw participation figures in the table above. Eissa’s own percentage-growth figure (12.3%) differs slightly from the one worked out here.', {
    height: 0, controls: [{ id: 'a', label: 'Treated before (%)', number: true, value: 46.4 }, { id: 'b', label: 'Treated after (%)', number: true, value: 55.4 }, { id: 'c', label: 'Control before (%)', number: true, value: 68.7 }, { id: 'd', label: 'Control after (%)', number: true, value: 74 }],
    buttons: [['Eissa', { a: 46.4, b: 55.4, c: 68.7, d: 74 }], ['Self-test numbers', { a: 50, b: 56, c: 80, d: 84 }]],
  }, (v, s, say) => {
    if (![v.a, v.b, v.c, v.d].every(x => x > 0)) return say([['Enter', 'four positive numbers']]);
    const pp = (v.b - v.a) - (v.d - v.c), rel = v.b / v.a - v.d / v.c;
    say([['DiD, equal growth in points', fix(pp, 1) + ' pp', true], ['DiD, equal percentage growth', fix(rel * 100, 1) + '%', true], ['The same, in points on the treated base', fix(rel * v.a, 1) + ' pp']]);
  });
  }
})();
