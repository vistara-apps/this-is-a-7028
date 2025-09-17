import React from 'react'
import { Sparkles, Brain, TrendingUp } from 'lucide-react'

export function AIRecommendationCard({ recommendation, variant = 'detailed' }) {
  if (variant === 'quick') {
    return (
      <div className="card bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-textPrimary">{recommendation.title}</h3>
            <p className="text-sm text-textSecondary">{recommendation.reason}</p>
          </div>
          <div className="text-right">
            <span className="text-sm font-medium text-accent">{recommendation.confidence}% match</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20">
      <div className="flex items-center space-x-2 mb-4">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Brain className="w-6 h-6 text-primary" />
        </div>
        <h3 className="heading">AI Recommendation</h3>
        <div className="flex items-center space-x-1 ml-auto">
          <TrendingUp className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-accent">{recommendation.confidence}% match</span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="font-semibold text-textPrimary mb-2">{recommendation.title}</h4>
          <p className="text-textSecondary">{recommendation.description}</p>
        </div>

        <div className="bg-surface/50 rounded-lg p-4">
          <h5 className="font-medium text-textPrimary mb-2">Why this recommendation?</h5>
          <p className="text-sm text-textSecondary">{recommendation.reason}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {recommendation.tags?.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <button className="btn-primary w-full">
          View Gift Details
        </button>
      </div>
    </div>
  )
}