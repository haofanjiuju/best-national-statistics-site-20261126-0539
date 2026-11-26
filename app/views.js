// 视图：哈希路由 + 各栏目页面。所有页面由数据渲染，控件全部真实起作用。
import {
  GDP, INDUSTRY_SHARE, POPULATION, AGE_2024, EMPLOYMENT, JOBS_BY_SECTOR,
  PRICES, CPI_GROUPS_2024, TRADE, TRADE_PARTNERS_2024, PROVINCES_2024,
  KEY_2024, SOURCES,
} from './data.js';
import { lineChart, barChart, hbarChart, stackedBars, PALETTE } from './charts.js';

const NAV = [
  { hash: '#/', label: '首页' },
  { hash: '#/population', label: '人口' },
  { hash: '#/economy', label: '经济' },
  { hash: '#/employment', label: '就业' },
  { hash: '#/prices', label: '物价' },
  { hash: '#/trade', label: '贸易' },
  { hash: '#/regions', label: '地区对比' },
];

function nav(active) {
  return '<nav class="nav" aria-label="栏目导航">'
    + NAV.map((n) => `<a href="${n.hash}" class="${n.hash === active ? 'active' : ''}">${n.label}</a>`).join('')
    + '</nav>';
}

function header(active) {
  return `<header class="site-header"><div class="wrap header-in">
    <a class="brand" href="#/"><span class="brand-mark">国</span><span class="brand-name">国数通</span><span class="brand-sub">中国国家统计</span></a>
    ${nav(active)}
  </div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="wrap">
    <p>数据来源：${SOURCES.nbs}；${SOURCES.gacc}；${SOURCES.wb}。${SOURCES.note}</p>
    <p>国数通为独立整理的公开统计数据站点，与国家统计局无隶属关系。数据更新至 2024 年；使用本站数据请注明来源。</p>
  </div></footer>`;
}

function kpi(label, value, sub) {
  return `<div class="kpi"><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div></div>`;
}

function sourceLine(text) {
  return `<p class="source">来源：${text}</p>`;
}

function chartCard(title, desc, chartHtml, id) {
  return `<section class="card" ${id ? `id="${id}"` : ''}><h2>${title}</h2><p class="card-desc">${desc}</p><div class="chart-wrap">${chartHtml}</div></section>`;
}

// ---------- 首页 ----------
export function homeView() {
  const gdpLine = lineChart(
    GDP.map((g) => ({ x: g.year, y: +(g.value / 10000).toFixed(2) })),
    { title: '国内生产总值 2015–2024', format: (v) => v.toFixed(0), color: PALETTE.blue, showValues: false },
  );
  const popBars = barChart(
    POPULATION.map((p) => ({ label: String(p.year).slice(2), value: p.total })),
    { title: '年末总人口 2015–2024', format: (v) => v.toFixed(2), color: PALETTE.teal },
  );
  const topProv = [...PROVINCES_2024].sort((a, b) => b.gdp - a.gdp).slice(0, 5);
  const provBars = hbarChart(
    topProv.map((p) => ({ label: p.name, value: +(p.gdp / 10000).toFixed(2) })),
    { title: '2024 年 GDP 前五省', format: (v) => v.toFixed(2) + ' 万亿', color: PALETTE.blue },
  );
  const cards = NAV.slice(1).map((n) => {
    const blurb = {
      '#/population': '14.08 亿人 · 城镇化率 67.0%',
      '#/economy': 'GDP 134.91 万亿元 · 增长 5.0%',
      '#/employment': '城镇新增就业 1,256 万人',
      '#/prices': 'CPI 上涨 0.2% · PPI 下降 2.2%',
      '#/trade': '货物进出口 43.85 万亿元',
      '#/regions': '31 个省区市 GDP 全对比',
    }[n.hash];
    return `<a class="section-card" href="${n.hash}"><span class="section-card-title">${n.label}</span><span class="section-card-text">${blurb}</span><span class="section-card-go">查看 →</span></a>`;
  }).join('');
  return header('#/') + `<main class="wrap">
    <section class="hero">
      <h1>中国统计，一站查清</h1>
      <p class="hero-sub">人口、经济、就业、物价、贸易与地区对比——十年公开数据，全部注明来源与年份，图表均可交互查看。</p>
      <p class="hero-meta">最新数据年份：2024 年 · 共 7 个栏目 · 31 个省区市</p>
    </section>
    <section class="kpi-grid" aria-label="2024 年关键指标">
      ${kpi('国内生产总值', '134.91 万亿元', '同比增长 5.0% · 国家统计局 2024 年')}
      ${kpi('年末总人口', '14.08 亿人', '城镇化率 67.0% · 国家统计局 2024 年')}
      ${kpi('人均 GDP', '95,749 元', '约 13,445 美元 · 世界银行 WDI 2024 年')}
      ${kpi('居民消费价格 CPI', '+0.2%', 'PPI 同比 −2.2% · 国家统计局 2024 年')}
      ${kpi('城镇调查失业率', '5.1%', '城镇新增就业 1,256 万人 · 2024 年')}
      ${kpi('货物进出口总额', '43.85 万亿元', '出口 25.45 万亿 · 顺差 7.06 万亿 · 海关总署 2024 年')}
    </section>
    <div class="grid-2">
      ${chartCard('国内生产总值 2015–2024（万亿元）', '十年间 GDP 从 68.89 万亿元增至 134.91 万亿元，2020 年疫情年份增速回落至 2.2%，2021 年反弹至 8.6%。', gdpLine, 'home-gdp')}
      ${chartCard('年末总人口 2015–2024（亿人）', '总人口 2021 年见顶 14.13 亿人后连续三年小幅下降，2024 年为 14.08 亿人。', popBars, 'home-pop')}
    </div>
    ${chartCard('2024 年 GDP 前五省（万亿元）', '广东连续 36 年居首，江苏紧随其后；前五省合计占全国 GDP 的 40% 以上。', provBars, 'home-prov')}
    <section class="card"><h2>按栏目浏览</h2><p class="card-desc">每个栏目都有十年序列图表与可排序、可筛选的数据表。</p>
    <div class="section-grid">${cards}</div></section>
    <section class="card note"><h2>怎么用本站</h2>
      <ol class="howto">
        <li>顶部导航进入任一栏目，查看该领域的十年趋势图与最新年份解读。</li>
        <li>地区对比页可按 GDP、人均 GDP 或增速排序，也可输入省份名筛选。</li>
        <li>每张图表与表格下方都注有数据来源与统计年份，引用时请一并注明。</li>
      </ol>
    </section>
  </main>` + footer();
}

// ---------- 人口 ----------
export function populationView(params) {
  const year = Number(params.get('year') || 2024);
  const row = POPULATION.find((p) => p.year === year) || POPULATION[POPULATION.length - 1];
  const options = POPULATION.map((p) => `<option value="${p.year}" ${p.year === row.year ? 'selected' : ''}>${p.year} 年</option>`).join('');
  const trend = lineChart(
    POPULATION.map((p) => ({ x: p.year, y: p.total })),
    { title: '年末总人口 2015–2024', format: (v) => v.toFixed(2), color: PALETTE.teal, showValues: false },
  );
  const rates = lineChart(
    POPULATION.map((p) => ({ x: p.year, y: p.birth })),
    { title: '出生率 2015–2024', format: (v) => v.toFixed(1), color: PALETTE.blue, showValues: true },
  );
  const ageBars = hbarChart(
    AGE_2024.map((a) => ({ label: a.group, value: a.value })),
    { title: '2024 年年龄结构', format: (v) => v.toLocaleString('zh-CN') + ' 万人', color: PALETTE.teal },
  );
  return header('#/population') + `<main class="wrap">
    <section class="page-head"><h1>人口</h1><p>总量、出生与死亡、城镇化与年龄结构。数据：国家统计局《中国统计年鉴》及年度统计公报。</p></section>
    <section class="card"><h2>按年份查看</h2>
      <form class="controls" onsubmit="return false">
        <label for="year-select">选择年份</label>
        <select id="year-select" data-route="population">${options}</select>
        <span class="control-hint">切换年份，下方三项指标随之更新。</span>
      </form>
      <div class="kpi-grid">
        ${kpi('年末总人口', row.total.toFixed(2) + ' 亿人', row.year + ' 年 · 国家统计局')}
        ${kpi('出生率', row.birth.toFixed(2) + '‰', '死亡率 ' + row.death.toFixed(2) + '‰ · ' + row.year + ' 年')}
        ${kpi('城镇化率', row.urban.toFixed(1) + '%', '常住人口城镇化率 · ' + row.year + ' 年')}
      </div>
    </section>
    <div class="grid-2">
      ${chartCard('年末总人口 2015–2024（亿人）', '2015–2021 年缓慢增长，2022 年起转为负增长，三年累计减少约 500 万人。', trend, 'pop-trend')}
      ${chartCard('出生率 2015–2024（‰）', '出生率从 2016 年的 12.95‰ 降至 2023 年的 6.39‰，2024 年小幅回升至 6.77‰。', rates, 'pop-birth')}
    </div>
    ${chartCard('2024 年年龄结构（万人）', '16–59 岁劳动年龄人口 8.58 亿人，占 60.9%；60 岁及以上 3.19 亿人，占 22.7%，其中 65 岁及以上 2.20 亿人。', ageBars, 'pop-age')}
    <section class="card"><h2>要点</h2><ul class="bullets">
      <li>2024 年出生人口 954 万人，死亡人口 1,093 万人，自然减少 139 万人。</li>
      <li>城镇常住人口 9.43 亿人，乡村 4.65 亿人，城镇化率 67.0%，比上年提高 0.8 个百分点。</li>
      <li>流动人口 2.98 亿人，其中跨省流动 1.29 亿人（国家统计局 2024 年公报）。</li>
    </ul>${sourceLine('国家统计局 2024 年国民经济和社会发展统计公报；《中国统计年鉴 2024》。')}</section>
  </main>` + footer();
}

// ---------- 经济 ----------
export function economyView(params) {
  const metric = params.get('metric') || 'gdp';
  const growthLine = lineChart(
    GDP.map((g) => ({ x: g.year, y: g.growth })),
    { title: 'GDP 增速 2015–2024', format: (v) => v.toFixed(1) + '%', color: PALETTE.red, showValues: true },
  );
  const chart = metric === 'growth' ? growthLine : lineChart(
    GDP.map((g) => ({ x: g.year, y: +(g.value / 10000).toFixed(2) })),
    { title: 'GDP 总量 2015–2024', format: (v) => v.toFixed(0), color: PALETTE.blue, showValues: false },
  );
  const industry = stackedBars(
    INDUSTRY_SHARE.map((r) => ({
      label: String(r.year),
      parts: [
        { value: r.primary, color: PALETTE.teal, name: '第一产业' },
        { value: r.secondary, color: PALETTE.blue, name: '第二产业' },
        { value: r.tertiary, color: PALETTE.gold, name: '第三产业' },
      ],
    })),
    { title: '三次产业结构' },
  );
  const tableRows = [...GDP].reverse().map((g) => `<tr><td>${g.year}</td><td>${(g.value / 10000).toFixed(2)} 万亿元</td><td>${g.growth.toFixed(1)}%</td><td>${(g.value / 140800).toFixed(0)} 元（约，按当年人口）</td></tr>`).join('');
  return header('#/economy') + `<main class="wrap">
    <section class="page-head"><h1>经济</h1><p>国内生产总值、增速与产业结构。数据：国家统计局；人均 GDP 美元口径见世界银行 WDI。</p></section>
    <section class="kpi-grid">
      ${kpi('2024 年 GDP', '134.91 万亿元', '同比增长 5.0%')}
      ${kpi('人均 GDP', '95,749 元', '约 13,445 美元 · 世界银行 2024 年')}
      ${kpi('第三产业占比', '53.3%', '第一产业 7.3% · 第二产业 39.4% · 2024 年')}
    </section>
    <section class="card"><h2>国内生产总值趋势</h2>
      <div class="controls" role="group" aria-label="切换指标">
        <button class="pill ${metric === 'gdp' ? 'active' : ''}" data-metric="gdp" data-route="economy">总量（万亿元）</button>
        <button class="pill ${metric === 'growth' ? 'active' : ''}" data-metric="growth" data-route="economy">增速（%）</button>
        <span class="control-hint">点按切换总量与增速视图。</span>
      </div>
      <div class="chart-wrap">${chart}</div>
      ${sourceLine('国家统计局《中国统计年鉴》；2024 年为初步核算数。')}
    </section>
    ${chartCard('三次产业占 GDP 比重（%）', '服务业占比从 2015 年的 50.2% 升至 2024 年的 53.3%，第二产业保持在 39% 左右，第一产业降至 7.3%。', industry, 'eco-industry')}
    <section class="card"><h2>GDP 与增速一览（2015–2024）</h2>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>年份</th><th>GDP</th><th>同比增速</th><th>人均 GDP（约）</th></tr></thead><tbody>${tableRows}</tbody></table></div>
      ${sourceLine('国家统计局；人均 GDP 按年末总人口估算。')}
    </section>
  </main>` + footer();
}

// ---------- 就业 ----------
export function employmentView() {
  const joblessLine = lineChart(
    EMPLOYMENT.filter((e) => e.jobless !== null).map((e) => ({ x: e.year, y: e.jobless })),
    { title: '城镇调查失业率 2018–2024', format: (v) => v.toFixed(1) + '%', color: PALETTE.red, showValues: true },
  );
  const jobsBars = barChart(
    EMPLOYMENT.map((e) => ({ label: String(e.year).slice(2), value: e.newJobs })),
    { title: '城镇新增就业 2015–2024', format: (v) => v.toLocaleString('zh-CN'), color: PALETTE.blue },
  );
  const sectorBars = hbarChart(
    JOBS_BY_SECTOR.map((s) => ({ label: s.sector, value: s.value })),
    { title: '2024 年分行业城镇单位就业人员', format: (v) => v.toLocaleString('zh-CN') + ' 万人', color: PALETTE.teal },
  );
  return header('#/employment') + `<main class="wrap">
    <section class="page-head"><h1>就业</h1><p>调查失业率、新增就业与行业分布。数据：国家统计局年度统计公报；行业就业为约数。</p></section>
    <section class="kpi-grid">
      ${kpi('城镇调查失业率', '5.1%', '2024 年平均 · 国家统计局')}
      ${kpi('城镇新增就业', '1,256 万人', '2024 年 · 完成全年目标 1,200 万人')}
      ${kpi('农民工总量', '29,973 万人', '2024 年 · 国家统计局农民工监测调查')}
    </section>
    <div class="grid-2">
      ${chartCard('城镇调查失业率 2018–2024（%）', '2018 年有统计以来年均失业率在 4.9%–5.6% 之间波动，2020 年疫情年份升至 5.6%，2024 年回落至 5.1%。', joblessLine, 'emp-jobless')}
      ${chartCard('城镇新增就业 2015–2024（万人）', '除 2020 年受疫情影响降至 1,186 万人外，其余年份均在 1,200 万人以上。', jobsBars, 'emp-jobs')}
    </div>
    ${chartCard('2024 年分行业城镇单位就业人员（万人，约数）', '制造业就业规模最大，约 3,600 万人；信息传输、软件和信息技术服务业约 650 万人。', sectorBars, 'emp-sector')}
    <section class="card"><h2>要点</h2><ul class="bullets">
      <li>2024 年末城镇登记失业率为 4.1%，低于 5.5% 以内的预期目标。</li>
      <li>2024 年全国居民人均可支配收入 41,314 元，比上年名义增长 5.3%（国家统计局）。</li>
      <li>16–24 岁青年失业率（不含在校学生）2024 年 12 月为 15.7%，高于总体水平。</li>
    </ul>${sourceLine('国家统计局 2024 年国民经济和社会发展统计公报。')}</section>
  </main>` + footer();
}

// ---------- 物价 ----------
export function pricesView() {
  const cpiLine = lineChart(
    PRICES.map((p) => ({ x: p.year, y: p.cpi })),
    { title: 'CPI 同比涨幅 2015–2024', format: (v) => v.toFixed(1) + '%', color: PALETTE.blue, showValues: true },
  );
  const ppiLine = lineChart(
    PRICES.map((p) => ({ x: p.year, y: p.ppi })),
    { title: 'PPI 同比涨幅 2015–2024', format: (v) => v.toFixed(1) + '%', color: PALETTE.red, showValues: true },
  );
  const groupBars = hbarChart(
    [...CPI_GROUPS_2024].sort((a, b) => b.change - a.change).map((g) => ({ label: g.group, value: g.change })),
    { title: '2024 年 CPI 八大类同比涨幅', format: (v) => (v > 0 ? '+' : '') + v.toFixed(1) + '%', color: PALETTE.teal, colorAt: (it) => (it.value < 0 ? PALETTE.red : PALETTE.teal) },
  );
  const rows = [...PRICES].reverse().map((p) => `<tr><td>${p.year}</td><td>${p.cpi > 0 ? '+' : ''}${p.cpi.toFixed(1)}%</td><td>${p.ppi > 0 ? '+' : ''}${p.ppi.toFixed(1)}%</td></tr>`).join('');
  return header('#/prices') + `<main class="wrap">
    <section class="page-head"><h1>物价</h1><p>居民消费价格指数 CPI 与工业生产者出厂价格指数 PPI。数据：国家统计局。</p></section>
    <section class="kpi-grid">
      ${kpi('2024 年 CPI', '+0.2%', '连续两年低位运行')}
      ${kpi('2024 年 PPI', '−2.2%', '连续两年下降')}
      ${kpi('2024 年核心 CPI', '+0.5%', '扣除食品和能源价格')}
    </section>
    <div class="grid-2">
      ${chartCard('CPI 同比涨幅 2015–2024（%）', 'CPI 涨幅自 2022 年的 2.0% 回落，2023、2024 年均为 0.2%，处于历史低位。', cpiLine, 'price-cpi')}
      ${chartCard('PPI 同比涨幅 2015–2024（%）', 'PPI 在 2021 年冲高至 8.1% 后转负，2023 年 −3.0%、2024 年 −2.2%。', ppiLine, 'price-ppi')}
    </div>
    ${chartCard('2024 年 CPI 八大类同比涨幅（%）', '其他用品及服务涨 3.6% 居首，食品烟酒与交通通信各降 0.6%，居住仅涨 0.1%。', groupBars, 'price-groups')}
    <section class="card"><h2>CPI 与 PPI 一览（2015–2024）</h2>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>年份</th><th>CPI 同比</th><th>PPI 同比</th></tr></thead><tbody>${rows}</tbody></table></div>
      ${sourceLine('国家统计局《中国统计年鉴》及月度价格指数发布。')}
    </section>
  </main>` + footer();
}

// ---------- 贸易 ----------
export function tradeView(params) {
  const tab = params.get('tab') || 'total';
  const totalChart = barChart(
    TRADE.map((t) => ({ label: String(t.year).slice(2), value: +(t.total / 10000).toFixed(2) })),
    { title: '货物进出口总额 2015–2024', format: (v) => v.toFixed(1), color: PALETTE.blue },
  );
  const balanceChart = barChart(
    TRADE.map((t) => ({ label: String(t.year).slice(2), value: +((t.export - t.import) / 10000).toFixed(2) })),
    { title: '货物贸易顺差 2015–2024', format: (v) => v.toFixed(1), color: PALETTE.teal },
  );
  const partnerBars = hbarChart(
    TRADE_PARTNERS_2024.map((p) => ({ label: p.partner, value: +(p.value / 10000).toFixed(2) })),
    { title: '2024 年主要贸易伙伴', format: (v) => v.toFixed(2) + ' 万亿', color: PALETTE.blue },
  );
  const chart = tab === 'balance' ? balanceChart : tab === 'partners' ? partnerBars : totalChart;
  const rows = [...TRADE].reverse().map((t) => `<tr><td>${t.year}</td><td>${(t.total / 10000).toFixed(2)}</td><td>${(t.export / 10000).toFixed(2)}</td><td>${(t.import / 10000).toFixed(2)}</td><td>${((t.export - t.import) / 10000).toFixed(2)}</td></tr>`).join('');
  return header('#/trade') + `<main class="wrap">
    <section class="page-head"><h1>贸易</h1><p>货物进出口、贸易顺差与主要伙伴。数据：海关总署；单位：万亿元。</p></section>
    <section class="kpi-grid">
      ${kpi('2024 年进出口总额', '43.85 万亿元', '同比增长 5.0% · 海关总署')}
      ${kpi('2024 年出口', '25.45 万亿元', '同比增长 7.1%')}
      ${kpi('2024 年贸易顺差', '7.06 万亿元', '约 9,922 亿美元 · 海关总署')}
    </section>
    <section class="card"><h2>贸易趋势</h2>
      <div class="controls" role="group" aria-label="切换贸易图表">
        <button class="pill ${tab === 'total' ? 'active' : ''}" data-tab="total" data-route="trade">进出口总额</button>
        <button class="pill ${tab === 'balance' ? 'active' : ''}" data-tab="balance" data-route="trade">贸易顺差</button>
        <button class="pill ${tab === 'partners' ? 'active' : ''}" data-tab="partners" data-route="trade">主要贸易伙伴</button>
        <span class="control-hint">点按切换三组图表。</span>
      </div>
      <div class="chart-wrap">${chart}</div>
      ${sourceLine('海关总署年度进出口统计；2024 年进出口规模创历史新高。')}
    </section>
    <section class="card"><h2>货物进出口一览（2015–2024，万亿元）</h2>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>年份</th><th>进出口总额</th><th>出口</th><th>进口</th><th>顺差</th></tr></thead><tbody>${rows}</tbody></table></div>
      ${sourceLine('海关总署。')}
    </section>
  </main>` + footer();
}

// ---------- 地区对比 ----------
export function regionsView(params) {
  const sort = params.get('sort') || 'gdp';
  const q = (params.get('q') || '').trim();
  let rows = [...PROVINCES_2024];
  if (q) rows = rows.filter((p) => p.name.includes(q));
  if (sort === 'perCapita') rows.sort((a, b) => b.perCapita - a.perCapita);
  else if (sort === 'growth') rows.sort((a, b) => b.growth - a.growth);
  else rows.sort((a, b) => b.gdp - a.gdp);
  const tableRows = rows.map((p, i) => `<tr><td>${i + 1}</td><td>${p.name}</td><td>${(p.gdp / 10000).toFixed(2)} 万亿元</td><td>${p.growth.toFixed(1)}%</td><td>${p.perCapita.toLocaleString('zh-CN')} 元</td></tr>`).join('')
    || '<tr><td colspan="5">没有匹配“' + q.replace(/</g, '&lt;') + '”的省份，请换一个关键词。</td></tr>';
  const top10 = [...PROVINCES_2024].sort((a, b) => b.gdp - a.gdp).slice(0, 10);
  const topBars = hbarChart(
    top10.map((p) => ({ label: p.name, value: +(p.gdp / 10000).toFixed(2) })),
    { title: '2024 年 GDP 前十省', format: (v) => v.toFixed(2) + ' 万亿', color: PALETTE.blue },
  );
  const sortBtn = (key, label) => `<button class="pill ${sort === key ? 'active' : ''}" data-sort="${key}" data-route="regions">${label}</button>`;
  return header('#/regions') + `<main class="wrap">
    <section class="page-head"><h1>地区对比</h1><p>31 个省（自治区、直辖市）2024 年 GDP、增速与人均 GDP。数据：国家统计局及各省统计公报；人均 GDP 为约数。</p></section>
    ${chartCard('2024 年 GDP 前十省（万亿元）', '广东 14.16 万亿元居首，江苏 13.71 万亿元次之；第十名湖南 5.32 万亿元。', topBars, 'reg-top10')}
    <section class="card"><h2>全部省份数据表</h2>
      <form class="controls" onsubmit="return false">
        <label for="q-input">搜索省份</label>
        <input id="q-input" type="search" placeholder="输入省份名，如 浙江" value="${q.replace(/"/g, '&quot;')}" data-route="regions" />
        <span class="control-hint">输入即筛选；排序按钮切换排名依据。</span>
      </form>
      <div class="controls" role="group" aria-label="排序方式">
        ${sortBtn('gdp', '按 GDP 排序')}
        ${sortBtn('perCapita', '按人均 GDP 排序')}
        ${sortBtn('growth', '按增速排序')}
      </div>
      <p class="result-count">共 ${rows.length} 个省份${q ? '（已按“' + q.replace(/</g, '&lt;') + '”筛选）' : ''}。</p>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>排名</th><th>省份</th><th>GDP</th><th>增速</th><th>人均 GDP</th></tr></thead><tbody>${tableRows}</tbody></table></div>
      ${sourceLine('国家统计局及各省 2024 年国民经济和社会发展统计公报；人均 GDP 按各省公报约数。')}
    </section>
    <section class="card"><h2>要点</h2><ul class="bullets">
      <li>按人均 GDP 排，北京（约 22.1 万元）、上海（约 20.7 万元）居前两位，江苏第三。</li>
      <li>按增速排，西藏（6.3%）、新疆（6.1%）居前，山西（2.0%）最低。</li>
      <li>中西部省份合计 GDP 约占全国的 40%，区域差距仍在，但增速普遍高于东部。</li>
    </ul></section>
  </main>` + footer();
}

export const ROUTES = {
  '/': homeView,
  '/population': populationView,
  '/economy': economyView,
  '/employment': employmentView,
  '/prices': pricesView,
  '/trade': tradeView,
  '/regions': regionsView,
};
