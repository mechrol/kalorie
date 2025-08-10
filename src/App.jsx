import React, { useState, useEffect } from 'react'
import { supabase } from './supabase'
import { useTranslation } from './context/TranslationContext'
import Auth from './components/Auth'
import LanguageSelector from './components/LanguageSelector'

function App() {
  const { t } = useTranslation()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState([])
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [formData, setFormData] = useState({
    produkty: '',
    kalorie: ''
  })

  useEffect(() => {
    // Check if user is already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (user) {
      fetchProducts()
    }
  }, [user])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('kalorie')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setProducts(data || [])
    } catch (error) {
      setError(t('errorFetchingProducts') + ' ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.produkty.trim() || !formData.kalorie.trim()) {
      setError(t('allFieldsRequired'))
      return
    }

    try {
      setAdding(true)
      setError('')
      setSuccess('')

      const { data, error } = await supabase
        .from('kalorie')
        .insert([{
          produkty: formData.produkty.trim(),
          kalorie: formData.kalorie.trim()
        }])
        .select()

      if (error) throw error

      setSuccess(t('productAddedSuccess'))
      setFormData({ produkty: '', kalorie: '' })
      fetchProducts()
    } catch (error) {
      setError(t('errorAddingProduct') + ' ' + error.message)
    } finally {
      setAdding(false)
    }
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    setProducts([])
    setError('')
    setSuccess('')
  }

  const clearMessages = () => {
    setError('')
    setSuccess('')
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">{t('loading')}</div>
      </div>
    )
  }

  if (!user) {
    return <Auth onAuthSuccess={setUser} />
  }

  return (
    <div className="container">
      <div className="header">
        <div className="header-top">
          <LanguageSelector />
        </div>
        <h1>{t('appTitle')}</h1>
        <p>{t('appSubtitle')}</p>
        <div className="user-info">
          <span>{t('loggedInAs')} {user.email}</span>
          <button onClick={handleSignOut} className="logout-btn">{t('logout')}</button>
        </div>
      </div>

      <div className="main-content">
        <div className="add-form">
          <h2>{t('addNewProduct')}</h2>
          
          {error && (
            <div className="error">
              {error}
              <button onClick={clearMessages} style={{float: 'right', background: 'none', border: 'none', color: '#c33', cursor: 'pointer'}}>×</button>
            </div>
          )}
          
          {success && (
            <div className="success">
              {success}
              <button onClick={clearMessages} style={{float: 'right', background: 'none', border: 'none', color: '#363', cursor: 'pointer'}}>×</button>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="produkty">{t('productName')}</label>
              <input
                type="text"
                id="produkty"
                name="produkty"
                value={formData.produkty}
                onChange={handleInputChange}
                placeholder={t('productNamePlaceholder')}
                disabled={adding}
              />
            </div>

            <div className="form-group">
              <label htmlFor="kalorie">{t('calorieValue')}</label>
              <input
                type="text"
                id="kalorie"
                name="kalorie"
                value={formData.kalorie}
                onChange={handleInputChange}
                placeholder={t('calorieValuePlaceholder')}
                disabled={adding}
              />
            </div>

            <button type="submit" className="btn" disabled={adding}>
              {adding ? t('adding') : t('addProduct')}
            </button>
          </form>
        </div>

        <div className="products-list">
          <h2>{t('productsList')} ({products.length})</h2>
          
          {loading ? (
            <div className="loading">{t('loadingProducts')}</div>
          ) : products.length === 0 ? (
            <div className="loading">{t('noProducts')}</div>
          ) : (
            <div className="products-grid">
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-name">{product.produkty}</div>
                  <div className="product-calories">{product.kalorie}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
