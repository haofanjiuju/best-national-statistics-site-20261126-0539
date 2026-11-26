// 图表：纯 SVG 手绘折线、柱状与横条图，不依赖任何外部库。
// 所有图表由数据驱动，数字直接标在图形上，手机上横向滚动查看。

const INK = '#12324f';
const BLUE = '#1f6fb2';
const RED = '#c8442c';
const TEAL = '#2a8a7a';
const GOLD = '#c99a2e';
const GREY = '#8a97a3';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

// 折线图：points 为 [{x, y, label}]，yLabel 格式化函数
export function lineChart(points, opts) {
  const w = opts.width || 760;
  const h = opts.height || 300;
  const padL = 58;
  const padR = 14;
  const padT = 18;
  const padB = 34;
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y).filter((y) => y !== null && y !== undefined);
  const minY = opts.minY !== undefined ? opts.minY : 0;
  const maxY = niceMax(Math.max(...ys) * 1.08);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const X = (x) => padL + ((x - x0) / (x1 - x0 || 1)) * (w - padL - padR);
  const Y = (y) => padT + (1 - (y - minY) / (maxY - minY)) * (h - padT - padB);
  const fmt = opts.format || ((v) => String(v));
  let grid = '';
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const v = minY + ((maxY - minY) * i) / steps;
    const y = Y(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e3e8ec" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${GREY}">${fmt(v)}</text>`;
  }
  let path = '';
  let dots = '';
  let labels = '';
  const shown = points.filter((p) => p.y !== null && p.y !== undefined);
  shown.forEach((p, i) => {
    path += (i === 0 ? 'M' : 'L') + X(p.x).toFixed(1) + ',' + Y(p.y).toFixed(1) + ' ';
    dots += `<circle cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="3.5" fill="${opts.color || BLUE}"/>`;
    if (opts.showValues) {
      labels += `<text x="${X(p.x).toFixed(1)}" y="${(Y(p.y) - 9).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${fmt(p.y)}</text>`;
    }
  });
  let xlabels = '';
  points.forEach((p) => {
    xlabels += `<text x="${X(p.x).toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="${GREY}">${esc(p.label ?? p.x)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title || '折线图')}" class="chart">`
    + grid
    + `<path d="${path}" fill="none" stroke="${opts.color || BLUE}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`
    + dots + labels + xlabels + '</svg>';
}

// 柱状图：items 为 [{label, value}]
export function barChart(items, opts) {
  const w = opts.width || 760;
  const h = opts.height || 300;
  const padL = 58;
  const padR = 14;
  const padT = 26;
  const padB = 34;
  const maxV = niceMax(Math.max(...items.map((i) => i.value)) * 1.1);
  const fmt = opts.format || ((v) => String(v));
  const slot = (w - padL - padR) / items.length;
  const bw = Math.min(46, slot * 0.62);
  let grid = '';
  for (let i = 0; i <= 4; i++) {
    const v = (maxV * i) / 4;
    const y = padT + (1 - i / 4) * (h - padT - padB);
    grid += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e3e8ec" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${GREY}">${fmt(v)}</text>`;
  }
  let bars = '';
  items.forEach((it, i) => {
    const x = padL + slot * i + (slot - bw) / 2;
    const bh = (it.value / maxV) * (h - padT - padB);
    const y = h - padB - bh;
    const color = opts.colorAt ? opts.colorAt(it, i) : (opts.color || BLUE);
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${color}"/>`
      + `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 7).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${fmt(it.value)}</text>`
      + `<text x="${(x + bw / 2).toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="${GREY}">${esc(it.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title || '柱状图')}" class="chart">` + grid + bars + '</svg>';
}

// 横条图（排名用）：items 为 [{label, value}]，支持负值（以零为基线双向出条）
export function hbarChart(items, opts) {
  const rowH = opts.rowHeight || 30;
  const w = opts.width || 760;
  const padL = 96;
  const padR = 70;
  const h = items.length * rowH + 14;
  const maxV = Math.max(...items.map((i) => i.value));
  const minV = Math.min(0, ...items.map((i) => i.value));
  const span = maxV - minV || 1;
  const plotW = w - padL - padR;
  const X = (v) => padL + ((v - minV) / span) * plotW;
  const fmt = opts.format || ((v) => String(v));
  let rows = '';
  items.forEach((it, i) => {
    const y = 7 + i * rowH;
    const x0 = X(0);
    const x1 = X(it.value);
    const bx = Math.min(x0, x1);
    const bw = Math.abs(x1 - x0);
    const labelX = it.value < 0 ? bx - 8 : x1 + 8;
    const anchor = it.value < 0 ? 'end' : 'start';
    rows += `<text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="12" fill="${INK}">${esc(it.label)}</text>`
      + `<rect x="${bx.toFixed(1)}" y="${y + 4}" width="${Math.max(bw, 1).toFixed(1)}" height="16" rx="3" fill="${opts.colorAt ? opts.colorAt(it, i) : (opts.color || BLUE)}"/>`
      + `<text x="${labelX.toFixed(1)}" y="${y + 17}" text-anchor="${anchor}" font-size="12" font-weight="600" fill="${INK}">${fmt(it.value)}</text>`;
  });
  if (minV < 0) {
    rows += `<line x1="${X(0).toFixed(1)}" y1="4" x2="${X(0).toFixed(1)}" y2="${h - 6}" stroke="#c3ccd2" stroke-width="1"/>`;
  }
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title || '横条图')}" class="chart">` + rows + '</svg>';
}

// 堆叠条（产业结构用）：rows 为 [{label, parts: [{value, color, name}]}]
export function stackedBars(rows, opts) {
  const w = opts.width || 760;
  const rowH = 44;
  const padL = 52;
  const padR = 14;
  const h = rows.length * rowH + 30;
  let out = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title || '堆叠条形图')}" class="chart">`;
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const total = r.parts.reduce((a, p) => a + p.value, 0);
    let x = padL;
    r.parts.forEach((p) => {
      const pw = (p.value / total) * (w - padL - padR);
      out += `<rect x="${x.toFixed(1)}" y="${y}" width="${pw.toFixed(1)}" height="22" fill="${p.color}"/>`
        + `<text x="${(x + pw / 2).toFixed(1)}" y="${y + 15}" text-anchor="middle" font-size="11" font-weight="600" fill="#fff">${p.value.toFixed(1)}%</text>`;
      x += pw;
    });
    out += `<text x="${padL - 8}" y="${y + 15}" text-anchor="end" font-size="12" fill="${INK}">${esc(r.label)}</text>`;
  });
  out += '</svg>';
  return out;
}

export const PALETTE = { ink: INK, blue: BLUE, red: RED, teal: TEAL, gold: GOLD, grey: GREY };
