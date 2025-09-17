import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, Gift, Calendar, Heart, ArrowRight, Star, Users, Zap } from 'lucide-react'
import { SearchInput } from '../components/SearchInput'
import { GiftCard } from '../components/GiftCard'
import { AIRecommendationCard } from '../components/AIRecommendationCard'

const featuredGifts = [
  {
    id: '1',
    name: 'Personalized Star Map',
    description: 'Custom constellation print for special moments',
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    priceRange: '$29-49',
    rating: 4.9,
    tags: ['romantic', 'personalized', 'anniversary']
  },
  {
    id: '2',
    name: 'Artisan Coffee Subscription',
    description: 'Monthly delivery of small-batch roasted beans',
    imageUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=300&fit=crop',
    priceRange: '$15-35',
    rating: 4.7,
    tags: ['subscription', 'coffee', 'monthly']
  },
  {
    id: '3',
    name: 'Mindfulness Journal Set',
    description: 'Beautiful guided journal with wellness prompts',
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop',
    priceRange: '$25-40',
    rating: 4.8,
    tags: ['wellness', 'self-care', 'mindfulness']
  }
]

const aiRecommendation = {
  title: 'Perfect for New Pet Parents',
  description: 'Based on your recent searches and the occasion, here are some thoughtful gifts for someone who just welcomed a furry friend.',
  reason: 'This recommendation combines practical pet care items with sentimental keepsakes, perfect for celebrating this special milestone.',
  confidence: 92,
  tags: ['pet care', 'practical', 'sentimental']
}

export function HomePage() {
  const handleSearch = (query) => {
    console.log('Searching for:', query)
    // Implement search functionality
  }

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-warm-50 to-warm-100 py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h1 className="display text-4xl md:text-6xl text-textPrimary">
                AI-powered gifting for
                <span className="text-primary block">moments that matter</span>
              </h1>
              <p className="body text-xl text-textSecondary max-w-2xl mx-auto">
                Discover perfect gifts for niche occasions with our intelligent recommendations. 
                From new pet parents to remote team celebrations.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/find-gift" className="btn-primary inline-flex items-center">
                <Sparkles className="w-5 h-5 mr-2" />
                Find Perfect Gift
              </Link>
              <Link to="/occasions" className="btn-outline">
                Browse Occasions
              </Link>
            </div>

            <div className="max-w-2xl mx-auto mt-12">
              <SearchInput 
                placeholder="Try 'new pet parent' or 'remote team celebration'..."
                onSearch={handleSearch}
                variant="withSuggestions"
                suggestions={['New pet parent', 'Remote team celebration', 'Self-care Sunday', 'Apology gift']}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container">
        <div className="text-center mb-16">
          <h2 className="display text-3xl md:text-4xl text-textPrimary mb-4">
            Why choose Giftyr?
          </h2>
          <p className="body text-textSecondary max-w-2xl mx-auto">
            Our AI-powered platform makes finding the perfect gift effortless and meaningful.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card text-center space-y-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h3 className="heading">AI Personalization</h3>
            <p className="text-textSecondary">
              Our smart algorithm analyzes preferences, occasion, and relationship to suggest truly personalized gifts.
            </p>
          </div>

          <div className="card text-center space-y-4">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
              <Calendar className="w-6 h-6 text-accent" />
            </div>
            <h3 className="heading">Smart Reminders</h3>
            <p className="text-textSecondary">
              Never miss an important occasion with intelligent reminders and advance gift suggestions.
            </p>
          </div>

          <div className="card text-center space-y-4">
            <div className="w-12 h-12 bg-warm-500/10 rounded-lg flex items-center justify-center mx-auto">
              <Gift className="w-6 h-6 text-warm-500" />
            </div>
            <h3 className="heading">Niche Occasions</h3>
            <p className="text-textSecondary">
              Specialized gift curation for unique moments that traditional guides don't cover.
            </p>
          </div>
        </div>
      </section>

      {/* AI Recommendation Preview */}
      <section className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="heading text-2xl text-textPrimary mb-2">AI-Powered Recommendations</h2>
            <p className="text-textSecondary">See how our AI creates personalized gift suggestions</p>
          </div>
          
          <AIRecommendationCard recommendation={aiRecommendation} />
        </div>
      </section>

      {/* Featured Gifts */}
      <section className="container">
        <div className="flex items-center justify-between mb-8">
          <h2 className="heading text-2xl text-textPrimary">Trending Gifts</h2>
          <Link to="/occasions" className="text-primary hover:text-primary/80 font-medium inline-flex items-center">
            View All
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredGifts.map((gift) => (
            <GiftCard key={gift.id} gift={gift} />
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-surface py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="heading text-2xl text-textPrimary mb-4">Loved by Gift-Givers</h2>
            <div className="flex items-center justify-center space-x-8 text-textSecondary">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>10,000+ Happy Users</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="w-5 h-5" />
                <span>99% Success Rate</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "Found the perfect gift for my colleague's work anniversary. The AI suggestions were spot-on!",
                author: "Sarah M.",
                role: "Marketing Manager"
              },
              {
                text: "Never knew what to get for my nephew's graduation. Giftyr made it so easy and thoughtful.",
                author: "Michael R.",
                role: "Uncle & Engineer"
              },
              {
                text: "The reminder feature saved me from forgetting my best friend's housewarming party.",
                author: "Jessica L.",
                role: "Busy Mom"
              }
            ].map((testimonial, index) => (
              <div key={index} className="card space-y-4">
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-textSecondary italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-medium text-textPrimary">{testimonial.author}</p>
                  <p className="text-sm text-textSecondary">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container">
        <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="display text-3xl md:text-4xl mb-4">
            Ready to give the perfect gift?
          </h2>
          <p className="body text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of thoughtful gift-givers who never miss a moment with our AI-powered recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/find-gift" className="bg-white text-primary px-8 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors">
              Start Finding Gifts
            </Link>
            <Link to="/subscription" className="border-2 border-white text-white px-8 py-3 rounded-md font-medium hover:bg-white hover:text-primary transition-colors">
              View Premium Plans
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}