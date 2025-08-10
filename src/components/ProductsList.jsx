import React, { useState } from 'react'
import { useTranslation } from '../context/TranslationContext'

function ProductsList({ products, loading }) {
  const { t } = useTranslation()
  const [isExpanded, setIsExpanded] = useState(false)
  const [showCount, setShowCount] = useState(5)

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded)
    if (!isExpanded) {
      setShowCount(products.length)
    } else {
      setShowCount(5)
    }
  }

  const displayedProducts = isExpanded ? products : products.slice(0, showCount)
  const hasMoreProducts = products.length > 5

  if (loading) {
    return (
      <div className="products-list">
        <h2>{t('productsList')} (0)</h2>
        <div className="loading">{t('loadingProducts')}</div>
      </div>
    )
  }

  return (
    <div className="products-list">
      <div className="products-header">
        <h2>{t('productsList')} ({products.length})</h2>
        {hasMoreProducts && (
          <button 
            onClick={toggleExpanded}
            className="expand-btn"
            aria-expanded={isExpanded}
          >
            {isExpanded ? (
              <>
                <span>{t('showLess')}</span>
                <svg className="expand-icon expanded" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="18,15 12,9 6,15"></polyline>
                </svg>
              </>
            ) : (
              <>
                <span>{t('showAll')}</span>
                <svg className="expand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="6,9 12,15 18,9"></polyline>
                </svg>
              </>
            )}
          </button>
        )}
      </div>
      
      {products.length === 0 ? (
        <div className="loading">{t('noProducts')}</div>
      ) : (
        <>
          <div className="products-grid">
            {displayedProducts.map((product, index) => (
              <div 
                key={product.id} 
                className="product-card"
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="product-name">{product.produkty}</div>
                <div className="product-calories">{product.kalorie}</div>
              </div>
            ))}
          </div>
          
          {hasMoreProducts && !isExpanded && (
            <div className="products-summary">
              <p>
                {t('showAll').replace('Show all', `Showing ${showCount} of ${products.length} products`)}
                {t('showAll').includes('Pokaż') && `Pokazano ${showCount} z ${products.length} produktów`}
                {t('showAll').includes('Arată') && `Se afișează ${showCount} din ${products.length} produse`}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default ProductsList
