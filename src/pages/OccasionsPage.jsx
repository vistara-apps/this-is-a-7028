import React, { useState } from 'react'
import { Calendar, Search, Filter, Gift, Heart, Star } from 'lucide-react'
import { SearchInput } from '../components/SearchInput'
import { GiftCard } from '../components/GiftCard'
import { OccasionFilter } from '../components/OccasionFilter'

const occasions = [
  {
    id: 'new-pet',
    name: 'New Pet Parent',
    description: 'Celebrate the joy of welcoming a furry family member',
    image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400&h=300&fit=crop',
    giftCount: 24,
    color: 'from-warm-400 to-warm-600'
  },
  {
    id: 'remote-team',
    name: 'Remote Team Celebration',
    description: 'Bring the team together with thoughtful virtual gifts',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop',
    giftCount: 18,
    color: 'from-blue-400 to-blue-600'
  },
  {
    id: 'self-care',
    name: 'Self-Care Sunday',
    description: 'Encourage relaxation and personal wellness',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop',
    giftCount: 32,
    color: 'from-green-400 to-green-600'
  },
  {
    id: 'apology',
    name: 'Apology Gift',
    description: 'Thoughtful gestures to mend relationships',
    image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&h=300&fit=crop',
    giftCount: 15,
    color: 'from-pink-400 to-pink-600'
  },
  {
    id: 'first-apartment',
    name: 'First Apartment',
    description: 'Help someone make their new space feel like home',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    giftCount: 28,
    color: 'from-purple-400 to-purple-600'
  },
  {
    id: 'plant-parent',
    name: 'New Plant Parent',
    description: 'Support their green thumb journey',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
    giftCount: 21,
    color: 'from-emerald-400 to-emerald-600'
  }
]

const occasionGifts = [
  {
    id: '1',
    name: 'Smart Pet Camera',
    description: 'Keep an eye on your furry friend while away',
    imageUrl: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
    priceRange: '$89-149',
    rating: 4.7,
    tags: ['tech', 'pets', 'monitoring']
  },
  {
    id: '2',
    name: 'Pet DNA Test Kit',
    description: 'Discover your pet\'s breed and health insights',
    imageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop',
    priceRange: '$79-129',
    rating: 4.5,
    tags: ['health', 'discovery', 'science']
  },
  {
    id: '3',
    name: 'Personalized Pet Blanket',
    description: 'Cozy custom blanket with your pet\'s name',
    imageUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop',
    priceRange: '$35-55',
    rating: 4.9,
    tags: ['personalized', 'comfort', 'cozy']
  }
]

export function OccasionsPage() {
  const [selectedOccasion, setSelectedOccasion] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilters, setSelectedFilters] = useState([])

  const handleOccasionSelect = (occasion) => {
    setSelectedOccasion(occasion)
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
  }

  if (selectedOccasion) {
    return (
      <div className="min-h-screen py-8">
        <div className="container">
          {/* Back Button */}
          <button
            onClick={() => setSelectedOccasion(null)}
            className="mb-6 text-primary hover:text-primary/80 font-medium"
          >
            ← Back to Occasions
          </button>

          {/* Occasion Header */}
          <div className="relative rounded-2xl overflow-hidden mb-8">
            <div className={`bg-gradient-to-r ${selectedOccasion.color} p-8 md:p-12 text-white`}>
              <div className="max-w-4xl">
                <h1 className="display text-3xl md:text-4xl mb-4">{selectedOccasion.name}</h1>
                <p className="body text-xl opacity-90 mb-6">{selectedOccasion.description}</p>
                <div className="flex items-center space-x-4 text-sm opacity-80">
                  <span className="flex items-center space-x-1">
                    <Gift className="w-4 h-4" />
                    <span>{selectedOccasion.giftCount} curated gifts</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Star className="w-4 h-4" />
                    <span>Expert recommendations</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-6 mb-8">
            <div className="flex-1">
              <SearchInput 
                placeholder={`Search ${selectedOccasion.name.toLowerCase()} gifts...`}
                onSearch={handleSearch}
              />
            </div>
            <div className="lg:w-64">
              <OccasionFilter 
                selectedOccasions={selectedFilters}
                onFilterChange={setSelectedFilters}
              />
            </div>
          </div>

          {/* Gift Results */}
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="heading text-xl text-textPrimary">
                Perfect gifts for {selectedOccasion.name.toLowerCase()}
              </h2>
              <span className="text-textSecondary">{occasionGifts.length} results</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {occasionGifts.map((gift) => (
                <GiftCard key={gift.id} gift={gift} />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="display text-3xl md:text-4xl text-textPrimary">
            Gift Ideas for Every Occasion
          </h1>
          <p className="body text-textSecondary max-w-2xl mx-auto">
            Discover curated gift collections for life's special moments, both big and small.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <SearchInput 
            placeholder="Search occasions or gift types..."
            onSearch={handleSearch}
            variant="withSuggestions"
            suggestions={['New pet parent', 'Remote celebration', 'Apology gift', 'Self-care']}
          />
        </div>

        {/* Featured Occasions Grid */}
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="heading text-2xl text-textPrimary">Niche Occasions</h2>
            <span className="text-textSecondary">{occasions.length} occasions</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {occasions.map((occasion) => (
              <div
                key={occasion.id}
                onClick={() => handleOccasionSelect(occasion)}
                className="card overflow-hidden cursor-pointer hover:shadow-lg transition-all transform hover:-translate-y-1"
              >
                <div className="relative">
                  <img
                    src={occasion.image}
                    alt={occasion.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${occasion.color} opacity-80`}></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="heading text-lg mb-1">{occasion.name}</h3>
                    <p className="text-sm opacity-90">{occasion.description}</p>
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center space-x-2 text-textSecondary">
                      <Gift className="w-4 h-4" />
                      <span className="text-sm">{occasion.giftCount} curated gifts</span>
                    </span>
                    <button className="text-primary hover:text-primary/80 font-medium text-sm">
                      Explore →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Categories */}
        <div className="mt-16 space-y-8">
          <h2 className="heading text-2xl text-textPrimary text-center">Popular Categories</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'Tech Lover', icon: '💻', count: 45 },
              { name: 'Foodie', icon: '🍽️', count: 38 },
              { name: 'Wellness', icon: '🧘', count: 29 },
              { name: 'Eco-Friendly', icon: '🌱', count: 33 },
              { name: 'Creative', icon: '🎨', count: 41 },
              { name: 'Adventure', icon: '🏔️', count: 27 }
            ].map((category) => (
              <div
                key={category.name}
                className="card text-center space-y-3 hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="text-3xl">{category.icon}</div>
                <div>
                  <h3 className="font-medium text-textPrimary">{category.name}</h3>
                  <p className="text-sm text-textSecondary">{category.count} gifts</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}