/**
 * src/shared/settings.js —— 版本号与主题偏好的单一真源
 *
 * 只保留当前界面实际使用的三件事：版本号、主题读写、主题指令词。
 * 旧多端外壳的设置/导出/关于文案已随 1.0.0 单壳重建移除，不再在此堆积。
 */

/** 版本真值（与 package.json 同步，preflight 会校验） */
export const VERSION = '1.1.0';

/** 主题偏好（system | light | dark），存在 localStorage 的 xael_theme 键 */
const THEME_KEY = 'xael_theme';
const THEME_VALUES = ['system', 'light', 'dark'];

/** 读主题偏好：非法或不可读时回落 system */
export function getTheme() {
  try {
    const v = JSON.parse(localStorage.getItem(THEME_KEY));
    return THEME_VALUES.includes(v) ? v : 'system';
  } catch {
    return 'system';
  }
}

/** 写主题偏好（非法值不写），返回是否写入 */
export function setTheme(v) {
  if (!THEME_VALUES.includes(v)) return false;
  try { localStorage.setItem(THEME_KEY, JSON.stringify(v)); } catch { /* 隐私模式忽略 */ }
  return true;
}

/** 当前实际生效的深浅色（system 时看系统） */
export function effectiveTheme() {
  const t = getTheme();
  if (t !== 'system') return t;
  try {
    if (typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  } catch { /* 无 matchMedia 的环境按浅色 */ }
  return 'light';
}

/** 主题切换指令词：命中后直接切换并回执，不进入推演 */
export const THEME_COMMANDS = [
  { words: ['切换主题', '主题切换'], value: null },      // null = 深浅互换
  { words: ['深色模式', '夜间模式', '深色主题'], value: 'dark' },
  { words: ['浅色模式', '日间模式', '浅色主题'], value: 'light' },
  { words: ['跟随系统'], value: 'system' },
];

/** 主题切换成功回执 */
export const themeSwitched = {
  dark: '已切换为深色主题',
  light: '已切换为浅色主题',
  system: '已跟随系统主题',
};
