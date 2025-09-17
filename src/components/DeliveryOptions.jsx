import React, { useState } from 'react'
import { Truck, Clock, MapPin, Star } from 'lucide-react'

const deliveryProviders = [
  {
    id: 'express',
    name: 'Express Delivery',
    description: 'Same-day delivery available',
    price: '$15.99',
    time: '2-4 hours',
    rating: 4.8,
    logo: '🚚'
  },
  {
    id: 'standard',
    name: 'Standard Shipping',
    description: 'Reliable next-day delivery',
    price: '$8.99',
    time: '1-2 days',
    rating: 4.6,
    logo: '📦'
  },
  {
    id: 'premium',
    name: 'Premium White Glove',
    description: 'Special handling & presentation',
    price: '$29.99',
    time: '3-5 hours',
    rating: 4.9,
    logo: '🎁'
  },
  {
    id: 'international',
    name: 'International Express',
    description: 'Worldwide delivery',
    price: '$45.99',
    time: '3-7 days',
    rating: 4.5,
    logo: '✈️'
  }
]

export function DeliveryOptions({ variant = 'list', onSelectDelivery, selectedDelivery }) {
  const [selected, setSelected] = useState(selectedDelivery)

  const handleSelect = (provider) => {
    setSelected(provider.id)
    if (onSelectDelivery) {
      onSelectDelivery(provider)
    }
  }

  if (variant === 'carousel') {
    return (
      <div className="flex space-x-4 overflow-x-auto pb-4">
        {deliveryProviders.map((provider) => (
          <div
            key={provider.id}
            className={`card min-w-[280px] cursor-pointer transition-all ${
              selected === provider.id 
                ? 'ring-2 ring-primary bg-primary/5' 
                : 'hover:shadow-lg'
            }`}
            onClick={() => handleSelect(provider)}
          >
            <DeliveryCard provider={provider} />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {deliveryProviders.map((provider) => (
        <div
          key={provider.id}
          className={`card cursor-pointer transition-all ${
            selected === provider.id 
              ? 'ring-2 ring-primary bg-primary/5' 
              : 'hover:shadow-lg'
          }`}
          onClick={() => handleSelect(provider)}
        >
          <DeliveryCard provider={provider} />
        </div>
      ))}
    </div>
  )
}

function DeliveryCard({ provider }) {
  return (
    <div className="flex items-center space-x-4">
      <div className="text-3xl">{provider.logo}</div>
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-semibold text-textPrimary">{provider.name}</h3>
          <span className="font-bold text-primary">{provider.price}</span>
        </div>
        <p className="text-sm text-textSecondary mb-2">{provider.description}</p>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4 text-textSecondary" />
            <span className="text-textSecondary">{provider.time}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="text-textSecondary">{provider.rating}</span>
          </div>
        </div>
      </div>
    </div>
  )
}