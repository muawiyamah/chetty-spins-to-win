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
    add('Reset', () => set(Object.fromEntries(controls.map(c => [c.id, c.check ? false : c.value]))));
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

  // 1. The selection diagram
  widget('diagram', 'Play: the selection diagram', 'Demand, average cost (AC) and marginal cost (MC) as straight lines. Start from either panel in the note, then move the lines.', {
    height: 250,
    controls: [
      { id: 'A', label: 'Demand intercept', min: 100, max: 200, step: 5, value: 160 }, { id: 'B', label: 'Demand slope', min: 60, max: 200, step: 5, value: 150 },
      { id: 'a', label: 'Cost intercept', min: 0, max: 150, step: 5, value: 120 }, { id: 'b', label: 'AC falls with Q by (negative: rises)', min: -60, max: 80, step: 5, value: 50 },
      { id: 'l', label: 'Cost of raising £1 of tax (λ)', min: 0, max: 0.6, step: 0.05, value: 0.3 },
    ],
    buttons: [['Adverse (left panel)', { A: 160, B: 150, a: 120, b: 50 }], ['Advantageous (right panel)', { A: 140, B: 100, a: 20, b: -50 }]],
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
    text(s, 340, 229, 'Share insured', 'mut', 'end'); text(s, 38, 14, 'Price and cost', 'mut');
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
})();
