import React, { useState } from 'react'
import { supabase } from '../supabase'
import { useTranslation } from '../context/TranslationContext.jsx'
import LanguageSelector from './LanguageSelector.jsx'

function Auth({ onAuthSuccess }) {
  const { t } = useTranslation()
  const [loading, setLoading] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleAuth = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      let result
      if (isSignUp) {
        result = await supabase.auth.signUp({
          email,
          password,
        })
      } else {
        result = await supabase.auth.signInWithPassword({
          email,
          password,
        })
      }

      if (result.error) throw result.error

      if (result.data.user) {
        onAuthSuccess(result.data.user)
      }
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <LanguageSelector />
        </div>
        
        <h2>{isSignUp ? t('register') : t('login')}</h2>
        <p>{isSignUp ? t('registerPrompt') : t('loginPrompt')}</p>

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        <form onSubmit={handleAuth}>
          <div className="form-group">
            <label htmlFor="email">{t('email')}:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="twoj@email.com"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">{t('password')}:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('passwordPlaceholder')}
              required
              disabled={loading}
              minLength={6}
            />
          </div>

          <button type="submit" className="btn" disabled={loading}>
            {loading ? t('loading') : (isSignUp ? t('register') : t('login'))}
          </button>
        </form>

        <p className="auth-switch">
          {isSignUp ? t('haveAccount') : t('noAccount')}
          <button 
            type="button" 
            onClick={() => setIsSignUp(!isSignUp)}
            className="link-btn"
            disabled={loading}
          >
            {isSignUp ? t('login') : t('register')}
          </button>
        </p>
      </div>
    </div>
  )
}

export default Auth
