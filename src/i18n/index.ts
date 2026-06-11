import { translations as et } from './et'
import { translations as en } from './en'
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  LANGS,
  type Lang,
  type LocalizedText,
  type Translations,
} from './types'

export * from './types'

const dictionaries: Record<Lang, Translations> = { et, en }

export function isLang(value: string | undefined): value is Lang {
  return LANGS.includes(value as Lang)
}

export function getDictionary(lang: Lang): Translations {
  return dictionaries[lang]
}

export function detectPreferredLang(): Lang {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY)
    if (isLang(stored ?? undefined)) return stored as Lang
  } catch {
    /* private browsing or SSR */
  }

  if (typeof navigator !== 'undefined') {
    const browser = navigator.language.toLowerCase()
    if (browser.startsWith('en')) return 'en'
  }
  return DEFAULT_LANG
}

export function persistLang(lang: Lang) {
  localStorage.setItem(LANG_STORAGE_KEY, lang)
}

export function localized(text: LocalizedText, lang: Lang): string {
  return lang === 'et' ? text.et : text.en
}

type PathKeys<T, Prefix extends string = ''> = T extends object
  ? {
      [K in keyof T & string]: T[K] extends object
        ? PathKeys<T[K], `${Prefix}${K}.`>
        : `${Prefix}${K}`
    }[keyof T & string]
  : never

export type TranslationKey = PathKeys<Translations>

export function translate(lang: Lang, key: TranslationKey): string {
  const parts = key.split('.')
  let node: unknown = dictionaries[lang]
  for (const part of parts) {
    if (node && typeof node === 'object' && part in node) {
      node = (node as Record<string, unknown>)[part]
    } else {
      return key
    }
  }
  return typeof node === 'string' ? node : key
}
