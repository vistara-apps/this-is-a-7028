import React from 'react'
import { Heart, ShoppingCart, Star, DollarSign } from 'lucide-react'
import { useApp } from '../contexts/AppContext'

export function GiftCard({ gift, variant = 'vertical' }) {
  const { saveGift, removeSavedGift, state } = useApp()
  const isSaved = state.savedGifts.some(saved => saved.id === gift.id)

  const handleToggleSave = () => {
    if (isSaved) {
      removeSavedGift(gift.id)
    } else {
      saveGift(gift)
    }
  }

  const cardClasses = {
    vertical: 'card flex flex-col',
    horizontal: 'card flex flex-row space-x-4',
    compact: 'card flex flex-row items-center space-x-3 p-4'
  }

  const imageClasses = {
    vertical: 'w-full h-48 object-cover rounded-md mb-4',
    horizontal: 'w-32 h-32 object-cover rounded-md flex-shrink-0',
    compact: 'w-16 h-16 object-cover rounded-md flex-shrink-0'
  }

  return (
    <div className={`${cardClasses[variant]} animate-fade-in`}>
      <img
        src={gift.imageUrl}
        alt={gift.name}
        className={imageClasses[variant]}
      />
      
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between mb-2">
          <h3 className={variant === 'compact' ? 'font-medium text-sm' : 'heading text-lg'}>
            {gift.name}
          </h3>
          <button
            onClick={handleToggleSave}
            className={`p-1.5 rounded-full transition-colors ${
              isSaved 
                ? 'text-red-500 hover:text-red-600' 
                : 'text-textSecondary hover:text-red-500'
            }`}
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {variant !== 'compact' && (
          <p className="caption mb-3 line-clamp-2">{gift.description}</p>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-4 h-4 text-accent" />
            <span className="font-semibold text-accent">{gift.priceRange}</span>
            {gift.rating && (
              <>
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm text-textSecondary">{gift.rating}</span>
              </>
            )}
          </div>
          
          {variant !== 'compact' && (
            <button className="btn-primary text-sm px-4 py-2">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </button>
          )}
        </div>

        {gift.tags && variant === 'vertical' && (
          <div className="flex flex-wrap gap-1 mt-3">
            {gift.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs bg-gray-100 text-textSecondary rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}