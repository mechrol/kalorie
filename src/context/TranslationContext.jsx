import React, { createContext, useContext, useState, useEffect } from 'react'
import { translations } from '../translations'

const TranslationContext = createContext(null)

export function TranslationProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    // Safe localStorage access for Vercel deployment
    if (typeof window !== 'undefined') {
      return localStorage.getItem('language') || 'pl'
    }
    return 'pl'
  })

  useEffect(() => {
    // Safe localStorage access for Vercel deployment
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', language)
    }
  }, [language])

  const t = (key) => {
    return translations[language]?.[key] || translations.pl[key] || key
  }

  const changeLanguage = (newLanguage) => {
    if (translations[newLanguage]) {
      setLanguage(newLanguage)
    }
  }

  const value = {
    t,
    language,
    changeLanguage,
    availableLanguages: Object.keys(translations)
  }

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  )
}

export function useTranslation() {
  const context = useContext(TranslationContext)
  if (context === null) {
    throw new Error('useTranslation must be used within a TranslationProvider')
  }
  return context
}
