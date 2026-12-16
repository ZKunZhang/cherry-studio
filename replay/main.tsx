import i18n from 'i18next'
import React from 'react'
import { createRoot } from 'react-dom/client'
import { initReactI18next } from 'react-i18next'
const theme = new URLSearchParams(location.search).get('theme') || 'light'
document.documentElement.className = theme
import 'REPO_ROOT/src/renderer/assets/styles/index.css'
import 'REPO_ROOT/src/renderer/assets/styles/tailwind.css'
import en from 'REPO_ROOT/src/renderer/i18n/locales/en-us.json'
import zh from 'REPO_ROOT/src/renderer/i18n/locales/zh-cn.json'
const lng = location.search.slice(1, 3)
await i18n
  .use(initReactI18next)
  .init({ lng, resources: { en: { translation: en }, zh: { translation: zh } }, keySeparator: false })
import ActionWindow from 'hook'
document.getElementById('root').style.height = '100vh'
createRoot(document.getElementById('root')!).render(<ActionWindow />)
