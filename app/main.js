// 入口：解析哈希路由并渲染页面，绑定页面内的交互控件。
import { ROUTES } from './views.js';

const app = document.getElementById('app');

function parseHash() {
  const raw = window.location.hash || '#/';
  const body = raw.slice(1);
  const [pathPart, queryPart] = body.split('?');
  const path = pathPart === '' ? '/' : pathPart;
  return { path, params: new URLSearchParams(queryPart || '') };
}

function setHash(path, params) {
  const q = params.toString();
  window.location.hash = '#' + path + (q ? '?' + q : '');
}

function render() {
  const { path, params } = parseHash();
  const view = ROUTES[path] || ROUTES['/'];
  app.innerHTML = view(params);
  document.title = '国数通 · 中国国家统计';
  window.scrollTo(0, 0);
  bindControls(path, params);
}

function bindControls(path, params) {
  // 年份选择器（人口页）
  const yearSelect = document.getElementById('year-select');
  if (yearSelect) {
    yearSelect.addEventListener('change', () => {
      const next = new URLSearchParams(params);
      next.set('year', yearSelect.value);
      setHash(path, next);
    });
  }
  // 指标切换按钮（经济页：总量 / 增速）
  document.querySelectorAll('[data-metric]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = new URLSearchParams(params);
      next.set('metric', btn.dataset.metric);
      setHash(path, next);
    });
  });
  // 图表切换按钮（贸易页）
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = new URLSearchParams(params);
      next.set('tab', btn.dataset.tab);
      setHash(path, next);
    });
  });
  // 排序按钮（地区页）
  document.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = new URLSearchParams(params);
      next.set('sort', btn.dataset.sort);
      setHash(path, next);
    });
  });
  // 搜索框（地区页）：输入即筛选，300ms 防抖
  const qInput = document.getElementById('q-input');
  if (qInput) {
    let timer = null;
    qInput.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const next = new URLSearchParams(params);
        if (qInput.value.trim()) next.set('q', qInput.value.trim());
        else next.delete('q');
        setHash(path, next);
      }, 300);
    });
    qInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') e.preventDefault();
    });
  }
}

window.addEventListener('hashchange', render);
render();
