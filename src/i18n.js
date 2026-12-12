import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import english from './locales/en/translation.json'
import indonesian from './locales/id/translation.json'
import german from './locales/de/translation.json'
import spanish from './locales/es/translation.json'
import french from './locales/fr/translation.json'
import italian from './locales/it/translation.json'
import portuguese from './locales/pt/translation.json'
import vietnamese from './locales/vi/translation.json'
import russian from './locales/ru/translation.json'
import arabic from './locales/ar/translation.json'
import chinese from './locales/zh/translation.json'
import japanese from './locales/ja/translation.json'
import kinyarwanda from './locales/rw/translation.json'
import swahili from './locales/sw/translation.json'

export const LANGUAGE_STORAGE_KEY = 'docuflow-language'

export const languages = [
  { code: 'en', shortCode: 'EN', name: 'English' },
  { code: 'id', shortCode: 'ID', name: 'Bahasa Indonesia' },
  { code: 'de', shortCode: 'DE', name: 'Deutsch' },
  { code: 'es', shortCode: 'ES', name: 'Español' },
  { code: 'fr', shortCode: 'FR', name: 'Français' },
  { code: 'it', shortCode: 'IT', name: 'Italiano' },
  { code: 'pt', shortCode: 'PT', name: 'Português' },
  { code: 'vi', shortCode: 'VI', name: 'Tiếng Việt' },
  { code: 'ru', shortCode: 'RU', name: 'Русский' },
  { code: 'ar', shortCode: 'AR', name: 'العربية' },
  { code: 'zh', shortCode: 'ZH', name: '简体中文' },
  { code: 'ja', shortCode: 'JA', name: '日本語' },
  { code: 'rw', shortCode: 'RW', name: 'Kinyarwanda' },
  { code: 'sw', shortCode: 'SW', name: 'Kiswahili' },
]

const languageCodes = new Set(languages.map(({ code }) => code))
const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
const initialLanguage = languageCodes.has(savedLanguage) ? savedLanguage : 'en'

const resources = {
  en: { translation: english },
  id: { translation: indonesian },
  de: { translation: german },
  es: { translation: spanish },
  fr: { translation: french },
  it: { translation: italian },
  pt: { translation: portuguese },
  vi: { translation: vietnamese },
  ru: { translation: russian },
  ar: { translation: arabic },
  zh: { translation: chinese },
  ja: { translation: japanese },
  rw: { translation: kinyarwanda },
  sw: { translation: swahili },
}

i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

function updateDocumentLanguage(language) {
  document.documentElement.lang = language
  document.documentElement.dir = i18n.dir(language)
}

updateDocumentLanguage(initialLanguage)
i18n.on('languageChanged', updateDocumentLanguage)

export function changeLanguage(language) {
  if (!languageCodes.has(language)) return
  window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  return i18n.changeLanguage(language)
}

export default i18n
