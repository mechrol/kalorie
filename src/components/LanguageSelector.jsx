import React from 'react'
import { useTranslation } from '../context/TranslationContext.jsx'

function LanguageSelector() {
  const { t, language, changeLanguage } = useTranslation()

  const languages = [
    { code: 'pl', name: t('polish'), flag: '🇵🇱' },
    { code: 'ro', name: t('romanian'), flag: '🇷🇴' },
    { code: 'en', name: t('english'), flag: '🇺🇸' }
  ]

  const handleLanguageChange = (e) => {
    const newLanguage = e.target.value
    console.log('Changing language to:', newLanguage) // Debug log
    changeLanguage(newLanguage)
  }

  return (
    <div className="language-selector">
      <label htmlFor="language-select">{t('language')}:</label>
      <select
        id="language-select"
        value={language}
        onChange={handleLanguageChange}
        className="language-select"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.flag} {lang.name}
          </option>
        ))}
      </select>
    </div>
  )
}

export default LanguageSelector
