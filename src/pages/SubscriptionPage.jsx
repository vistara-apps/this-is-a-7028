import React, { useState } from 'react'
import { Check, Star, Sparkles, Gift, Calendar, Zap } from 'lucide-react'
import { useApp } from '../contexts/AppContext'

const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 5,
    period: 'month',
    description: 'Perfect for casual gift-givers',
    features: [
      'AI gift recommendations',
      'Basic occasion reminders',
      'Save up to 10 gifts',
      'Email support',
      'Standard delivery options'
    ],
    limitations: [
      'Limited to 5 AI searches per month',
      'Basic personalization',
      'No premium gift curation'
    ],
    color: 'border-gray-200',
    buttonStyle: 'btn-outline'
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 15,
    period: 'month',
    description: 'For thoughtful gift experts',
    features: [
      'Unlimited AI recommendations',
      'Advanced personalization',
      'Smart calendar integration',
      'Priority customer support',
      'Curated premium gift bundles',
      'Bulk gift management',
      'Social media integration',
      'Advanced delivery scheduling',
      'Gift tracking & analytics'
    ],
    popular: true,
    color: 'border-primary ring-2 ring-primary',
    buttonStyle: 'btn-primary'
  }
]

export function SubscriptionPage() {
  const [selectedPlan, setSelectedPlan] = useState('premium')
  const [billingPeriod, setBillingPeriod] = useState('monthly')
  const { state } = useApp()

  const handleSubscribe = (planId) => {
    console.log('Subscribing to plan:', planId)
    // Implement Stripe checkout integration
  }

  const currentPlan = state.subscription?.tier

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        {/* Header */}
        <div className="text-center space-y-6 mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium">
            <Star className="w-4 h-4" />
            <span>Join 10,000+ Happy Gift-Givers</span>
          </div>
          
          <h1 className="display text-3xl md:text-5xl text-textPrimary">
            Choose Your Perfect
            <span className="text-primary block">Gifting Plan</span>
          </h1>
          
          <p className="body text-xl text-textSecondary max-w-3xl mx-auto">
            Unlock the power of AI-driven gift recommendations and never miss another special occasion.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={`text-sm font-medium ${billingPeriod === 'monthly' ? 'text-textPrimary' : 'text-textSecondary'}`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                billingPeriod === 'yearly' ? 'bg-primary' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  billingPeriod === 'yearly' ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${billingPeriod === 'yearly' ? 'text-textPrimary' : 'text-textSecondary'}`}>
              Yearly
            </span>
            {billingPeriod === 'yearly' && (
              <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                Save 20%
              </span>
            )}
          </div>
        </div>

        {/* Plans Grid */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {plans.map((plan) => {
            const yearlyPrice = Math.round(plan.price * 12 * 0.8)
            const displayPrice = billingPeriod === 'yearly' ? yearlyPrice : plan.price
            const displayPeriod = billingPeriod === 'yearly' ? 'year' : plan.period
            
            return (
              <div
                key={plan.id}
                className={`card relative ${plan.color} ${plan.popular ? 'scale-105' : ''} transition-all hover:shadow-lg`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="space-y-6">
                  {/* Plan Header */}
                  <div className="text-center space-y-2">
                    <h3 className="heading text-xl">{plan.name}</h3>
                    <p className="text-textSecondary">{plan.description}</p>
                    <div className="space-y-1">
                      <div className="flex items-baseline justify-center space-x-1">
                        <span className="text-3xl font-bold text-textPrimary">${displayPrice}</span>
                        <span className="text-textSecondary">/{displayPeriod}</span>
                      </div>
                      {billingPeriod === 'yearly' && (
                        <p className="text-sm text-accent">
                          ${plan.price}/month when billed annually
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-textPrimary">What's included:</h4>
                    <ul className="space-y-3">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span className="text-textSecondary">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {plan.limitations && (
                      <div className="pt-4 border-t border-gray-100">
                        <h5 className="text-sm font-medium text-textSecondary mb-2">Limitations:</h5>
                        <ul className="space-y-1">
                          {plan.limitations.map((limitation, index) => (
                            <li key={index} className="text-sm text-textSecondary">
                              • {limitation}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => handleSubscribe(plan.id)}
                    disabled={currentPlan === plan.id}
                    className={`w-full ${plan.buttonStyle} ${
                      currentPlan === plan.id 
                        ? 'opacity-50 cursor-not-allowed' 
                        : ''
                    }`}
                  >
                    {currentPlan === plan.id ? 'Current Plan' : `Get ${plan.name}`}
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Features Comparison */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="heading text-2xl text-center text-textPrimary mb-8">
            Compare Features
          </h2>
          
          <div className="card overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-4 font-medium text-textPrimary">Feature</th>
                  <th className="text-center py-4 px-4 font-medium text-textPrimary">Basic</th>
                  <th className="text-center py-4 px-4 font-medium text-textPrimary">Premium</th>
                </tr>
              </thead>
              <tbody className="space-y-0">
                {[
                  { feature: 'AI Gift Recommendations', basic: '5/month', premium: 'Unlimited' },
                  { feature: 'Occasion Reminders', basic: 'Basic', premium: 'Smart Calendar' },
                  { feature: 'Saved Gifts', basic: '10', premium: 'Unlimited' },
                  { feature: 'Personalization Level', basic: 'Basic', premium: 'Advanced' },
                  { feature: 'Customer Support', basic: 'Email', premium: 'Priority' },
                  { feature: 'Premium Gift Curation', basic: '✗', premium: '✓' },
                  { feature: 'Social Media Integration', basic: '✗', premium: '✓' },
                  { feature: 'Gift Analytics', basic: '✗', premium: '✓' }
                ].map((row, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-3 px-4 text-textPrimary">{row.feature}</td>
                    <td className="py-3 px-4 text-center text-textSecondary">{row.basic}</td>
                    <td className="py-3 px-4 text-center text-primary font-medium">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Value Props */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h3 className="heading">AI-Powered Intelligence</h3>
            <p className="text-textSecondary">
              Our advanced AI learns your preferences and recipient details to suggest the perfect gifts every time.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
              <Calendar className="w-6 h-6 text-accent" />
            </div>
            <h3 className="heading">Never Miss a Date</h3>
            <p className="text-textSecondary">
              Smart reminders and calendar integration ensure you're always prepared for every special occasion.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-12 h-12 bg-warm-500/10 rounded-lg flex items-center justify-center mx-auto">
              <Zap className="w-6 h-6 text-warm-500" />
            </div>
            <h3 className="heading">Save Time & Stress</h3>
            <p className="text-textSecondary">
              Eliminate the guesswork and last-minute shopping with curated recommendations delivered instantly.
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <h2 className="heading text-2xl text-center text-textPrimary mb-8">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            {[
              {
                question: "Can I change my plan anytime?",
                answer: "Yes! You can upgrade, downgrade, or cancel your subscription at any time. Changes take effect at your next billing cycle."
              },
              {
                question: "How does the AI personalization work?",
                answer: "Our AI analyzes the recipient details you provide, along with occasion context and your preferences, to generate highly personalized gift recommendations."
              },
              {
                question: "Do you offer refunds?",
                answer: "We offer a 30-day money-back guarantee. If you're not satisfied with your subscription, contact us for a full refund."
              },
              {
                question: "Is my data secure?",
                answer: "Absolutely. We use enterprise-grade encryption and never share your personal information with third parties."
              }
            ].map((faq, index) => (
              <div key={index} className="card">
                <h3 className="font-medium text-textPrimary mb-2">{faq.question}</h3>
                <p className="text-textSecondary">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}