/** `skill` namespace dictionaries for the dedicated tool row and the Skills settings page. */

/** Dictionary namespace owned by this plugin. */
export const NS = 'skill'

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'row.title': 'Skill',
  'row.running': '正在加载 skill',
  'row.failed': 'skill 加载失败',
  'row.stopped': 'skill 加载已中止',
  'row.instructions': '说明',
  'row.inspect': '查看',
  'menu.userOnly': '仅用户',
  'settings.nav': '技能',
  'settings.title': '技能',
  'settings.intro': '当前会话可用的技能。每个会话的技能目录取决于其 Agent 预设与工作区；改动会在下一轮生效。',
  'settings.empty': '当前会话没有可用技能。',
  'settings.userOnly': '仅用户',
  'settings.loadFailed': '加载技能失败',
  'settings.retry': '重试',
  'settings.description': '说明',
} satisfies Record<string, string>

/** The skill namespace key union. */
export type SkillKey = keyof typeof zh

/** English dictionary, checked complete against the zh key set. */
export const en = {
  'row.title': 'Skill',
  'row.running': 'Loading skill',
  'row.failed': 'Skill load failed',
  'row.stopped': 'Skill load stopped',
  'row.instructions': 'Instructions',
  'row.inspect': 'Inspect',
  'menu.userOnly': 'user-only',
  'settings.nav': 'Skills',
  'settings.title': 'Skills',
  'settings.intro': 'The skills available to the current session. Each session catalog depends on its Agent preset and workspace; changes take effect on the next turn.',
  'settings.empty': 'No skills are available in the current session.',
  'settings.userOnly': 'user-only',
  'settings.loadFailed': 'Failed to load skills',
  'settings.retry': 'Retry',
  'settings.description': 'Description',
} satisfies Record<SkillKey, string>
