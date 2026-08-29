/**
 * Skills settings section: lists the skills available to the current session.
 *
 * This is a read-only catalog listing (client-only). It mirrors the `/` skill
 * menu's catalog for the active session (session-derived via the client
 * sessions store, so no host change is needed) and clearly marks user-only
 * skills. It owns its own load state, so opening the page never blocks the
 * settings shell and never fetches on background invalidations.
 */

import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { SkillEntry } from '@deepseek-ai/dsh-api-remotes/client'
import type { InjectFace } from '@deepseek-ai/dsh-client-ui-slots'
import type { en } from './locales.ts'
import styles from './SkillsSection.module.css'

/** Injected dependencies of {@link SkillsSection} (slot `inject`). */
export interface SkillsSectionInjected {
  /** Load the current session's skill catalog (resolves to a stable array). */
  fetchSkills: () => Promise<readonly SkillEntry[]>
  /** Section copy. */
  t: (key: keyof typeof en) => string
}

/** Props delivered by the slot outlet: the inject face spread flat. */
export type SkillsSectionProps = Partial<InjectFace<SkillsSectionInjected>>

type Status = 'idle' | 'loading' | 'ready' | 'error'

/**
 * Render the Skills section content column.
 * @param props - slot-delivered injected dependencies.
 * @returns the section, or null while the shell has not injected yet.
 */
export function SkillsSection(props: SkillsSectionProps): ReactNode {
  const { fetchSkills, t } = props
  const [status, setStatus] = useState<Status>('idle')
  const [skills, setSkills] = useState<readonly SkillEntry[]>([])
  const [error, setError] = useState<string | undefined>(undefined)
  const [reload, setReload] = useState(0)

  useEffect(() => {
    if (fetchSkills === undefined) return
    let cancelled = false
    setStatus('loading')
    setError(undefined)
    void fetchSkills()
      .then((list) => {
        if (cancelled) return
        setSkills(list)
        setStatus('ready')
      })
      .catch((cause: unknown) => {
        if (cancelled) return
        setError(cause instanceof Error ? cause.message : String(cause))
        setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [fetchSkills, reload])

  if (fetchSkills === undefined || t === undefined) return null

  if (status === 'error') {
    return (
      <div className={styles.section}>
        <h2 className={styles.title}>{t('settings.title')}</h2>
        <p className={styles.intro}>{t('settings.intro')}</p>
        <p className={styles.error}>{`${t('settings.loadFailed')}: ${error ?? ''}`}</p>
        <button type="button" className={styles.retry} onClick={() => setReload((n) => n + 1)}>
          {t('settings.retry')}
        </button>
      </div>
    )
  }

  return (
    <div className={styles.section}>
      <h2 className={styles.title}>{t('settings.title')}</h2>
      <p className={styles.intro}>{t('settings.intro')}</p>
      {status === 'ready' && skills.length === 0
        ? <p className={styles.empty}>{t('settings.empty')}</p>
        : null}
      <ul className={styles.list}>
        {skills.map((skill) => (
          <li key={skill.name} className={styles.row}>
            <span className={styles.rowName}>{skill.name}</span>
            {skill.modelInvocable === false
              ? <span className={styles.tag}>{t('settings.userOnly')}</span>
              : null}
            <span className={styles.rowDesc}>{skill.description}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
