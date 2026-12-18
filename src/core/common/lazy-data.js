/**
 * src/core/common/lazy-data.js —— 按需数据加载（浏览器 fetch / 测试预置）
 *
 * 大体积数据集（康熙字典、观音灵签、周公解梦词库）不随首屏 JS 打包，
 * 仅在对应功能运行时 fetch `public/data/<name>`；同一会话内按名字缓存 Promise。
 * Node 测试用 seedJsonData 注入，避免依赖真实网络或相对 URL。
 */

const cache = new Map();

/**
 * 载入一个 JSON 数据集。
 * @param {string} name public/data 下的文件名，如 'kangxi.json'
 * @returns {Promise<any>}
 */
export function loadJsonData(name) {
  if (cache.has(name)) return cache.get(name);
  if (typeof fetch !== 'function') {
    return Promise.reject(new Error('当前环境无 fetch，请先预置数据集：' + name));
  }
  const p = fetch('./data/' + name, { cache: 'force-cache' }).then((r) => {
    if (!r.ok) throw new Error('读取 ' + name + ' 失败：HTTP ' + r.status);
    return r.json();
  });
  cache.set(name, p);
  // 失败不占缓存，允许下次重试
  p.catch(() => { if (cache.get(name) === p) cache.delete(name); });
  return p;
}

/**
 * 预置数据集（测试 / 离线注入）。
 * @param {string} name
 * @param {any|Promise<any>} data
 */
export function seedJsonData(name, data) {
  cache.set(name, Promise.resolve(data));
}

/** 清掉一个或全部缓存 */
export function clearJsonData(name) {
  if (name == null) cache.clear();
  else cache.delete(name);
}
