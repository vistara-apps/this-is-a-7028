import React, { useState } from 'react'
import { Sparkles, User, Heart, Calendar, Search } from 'lucide-react'
import { SearchInput } from '../components/SearchInput'
import { OccasionFilter } from '../components/OccasionFilter'
import { GiftCard } from '../components/GiftCard'
import { AIRecommendationCard } from '../components/AIRecommendationCard'
import { useAIRecommendations } from '../hooks/useAIRecommendations'

const mockGifts = [
  {
    id: '1',
    name: 'Smart Pet Feeder',
    description: 'Automated feeding system with portion control',
    imageUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop',
    priceRange: '$89-129',
    rating: 4.6,
    tags: ['tech', 'pets', 'practical']
  },
  {
    id: '2',
    name: 'Custom Pet Portrait',
    description: 'Hand-drawn illustration of your furry friend',
    imageUrl: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400&h=300&fit=crop',
    priceRange: '$45-85',
    rating: 4.9,
    tags: ['personalized', 'art', 'sentimental']
  },
  {
    id: '3',
    name: 'Pet Care Starter Kit',
    description: 'Everything needed for new pet parents',
    imageUrl: 'https://images.unsplash.com/photo-1444212477490-ca407925329e?w=400&h=300&fit=crop',
    priceRange: '$65-95',
    rating: 4.7,
    tags: ['practical', 'bundle', 'essentials']
  }
]

export function FindGiftPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    occasion: '',
    recipientName: '',
    relationship: '',
    interests: '',
    personality: '',
    budget: '',
    notes: ''
  })
  const [selectedOccasions, setSelectedOccasions] = useState([])
  const [searchQuery, setSearchQuery] = useState('')

  const { generateRecommendations, recommendations, isLoading } = useAIRecommendations()

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleGenerateRecommendations = async () => {
    setStep(3)
    await generateRecommendations(formData)
  }

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h1 className="display text-3xl md:text-4xl text-textPrimary">
                Let's find the perfect gift
              </h1>
              <p className="body text-textSecondary max-w-2xl mx-auto">
                Tell us about the occasion and recipient, and our AI will generate personalized recommendations.
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <SearchInput 
                placeholder="Search by occasion or recipient type..."
                onSearch={setSearchQuery}
                variant="withSuggestions"
                suggestions={['New pet parent', 'Remote team celebration', 'Self-care Sunday']}
              />
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  What's the occasion?
                </label>
                <OccasionFilter 
                  variant="tags"
                  selectedOccasions={selectedOccasions}
                  onFilterChange={setSelectedOccasions}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Recipient's name (optional)
                  </label>
                  <input
                    type="text"
                    value={formData.recipientName}
                    onChange={(e) => handleInputChange('recipientName', e.target.value)}
                    placeholder="e.g., Sarah"
                    className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Your relationship
                  </label>
                  <select
                    value={formData.relationship}
                    onChange={(e) => handleInputChange('relationship', e.target.value)}
                    className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select relationship</option>
                    <option value="family">Family Member</option>
                    <option value="friend">Friend</option>
                    <option value="colleague">Colleague</option>
                    <option value="partner">Romantic Partner</option>
                    <option value="acquaintance">Acquaintance</option>
                  </select>
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={selectedOccasions.length === 0}
                className="btn-primary w-full md:w-auto mx-auto flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
                <Sparkles className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="heading text-2xl text-textPrimary">
                Tell us about the recipient
              </h2>
              <p className="text-textSecondary">
                The more we know, the better our AI recommendations will be.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  What are their interests or hobbies?
                </label>
                <textarea
                  value={formData.interests}
                  onChange={(e) => handleInputChange('interests', e.target.value)}
                  placeholder="e.g., cooking, reading, hiking, technology, art..."
                  rows={3}
                  className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  How would you describe their personality?
                </label>
                <textarea
                  value={formData.personality}
                  onChange={(e) => handleInputChange('personality', e.target.value)}
                  placeholder="e.g., practical, creative, adventurous, minimalist..."
                  rows={3}
                  className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Budget range
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                  className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select budget range</option>
                  <option value="under-25">Under $25</option>
                  <option value="25-50">$25 - $50</option>
                  <option value="50-100">$50 - $100</option>
                  <option value="100-200">$100 - $200</option>
                  <option value="over-200">Over $200</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Additional notes (optional)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  placeholder="Any specific preferences, allergies, or other details..."
                  rows={2}
                  className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="btn-secondary flex-1"
                >
                  Back
                </button>
                <button
                  onClick={handleGenerateRecommendations}
                  className="btn-primary flex-1"
                >
                  Generate AI Recommendations
                </button>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="heading text-2xl text-textPrimary">
                AI-Generated Recommendations
              </h2>
              <p className="text-textSecondary">
                Based on your inputs, here are personalized gift suggestions.
              </p>
            </div>

            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-textSecondary">Generating personalized recommendations...</p>
              </div>
            ) : (
              <div className="space-y-8">
                {recommendations.map((rec, index) => (
                  <AIRecommendationCard key={index} recommendation={rec} />
                ))}

                <div>
                  <h3 className="heading text-xl text-textPrimary mb-6">Similar Gifts You Might Like</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mockGifts.map((gift) => (
                      <GiftCard key={gift.id} gift={gift} />
                    ))}
                  </div>
                </div>

                <div className="text-center">
                  <button
                    onClick={() => setStep(1)}
                    className="btn-outline"
                  >
                    Start New Search
                  </button>
                </div>
              </div>
            )}
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        {/* Progress Indicator */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= stepNum 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-200 text-textSecondary'
                }`}>
                  {stepNum}
                </div>
                {stepNum < 3 && (
                  <div className={`w-12 h-1 mx-2 ${
                    step > stepNum ? 'bg-primary' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm text-textSecondary">
            <span>Occasion</span>
            <span>Details</span>
            <span>Results</span>
          </div>
        </div>

        {renderStepContent()}
      </div>
    </div>
  )
}