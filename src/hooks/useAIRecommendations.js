import { useState } from 'react'
import OpenAI from 'openai'

// Mock OpenAI for demo purposes - in production, use real API
const mockOpenAI = {
  chat: {
    completions: {
      create: async (params) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        return {
          choices: [
            {
              message: {
                content: JSON.stringify([
                  {
                    title: 'Smart Pet Camera with Treat Dispenser',
                    description: 'A perfect blend of technology and pet care that allows new pet parents to monitor and interact with their furry friend remotely.',
                    reason: 'This recommendation combines the recipient\'s tech interests with their new pet parent status. The interactive features help build bonds and provide peace of mind.',
                    confidence: 94,
                    tags: ['tech', 'interactive', 'peace-of-mind', 'bonding']
                  },
                  {
                    title: 'Personalized Pet Parent Survival Kit',
                    description: 'A curated collection of essential items including custom pet tags, training guides, and comfort items for both pet and parent.',
                    reason: 'New pet parents often feel overwhelmed. This practical yet thoughtful bundle addresses immediate needs while celebrating this special milestone.',
                    confidence: 89,
                    tags: ['practical', 'personalized', 'comprehensive', 'milestone']
                  }
                ])
              }
            }
          ]
        }
      }
    }
  }
}

export function useAIRecommendations() {
  const [recommendations, setRecommendations] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const generateRecommendations = async (formData) => {
    setIsLoading(true)
    setError(null)
    
    try {
      // In production, use real OpenAI client
      // const openai = new OpenAI({
      //   apiKey: process.env.REACT_APP_OPENAI_API_KEY,
      //   baseURL: "https://openrouter.ai/api/v1",
      //   dangerouslyAllowBrowser: true,
      // })

      const prompt = `
        Generate 2-3 personalized gift recommendations based on the following information:
        
        Occasion: ${formData.occasion || 'General gift giving'}
        Recipient: ${formData.recipientName || 'Not specified'}
        Relationship: ${formData.relationship || 'Not specified'}
        Interests: ${formData.interests || 'Not specified'}
        Personality: ${formData.personality || 'Not specified'}
        Budget: ${formData.budget || 'Not specified'}
        Additional notes: ${formData.notes || 'None'}
        
        Please respond with a JSON array of objects, each containing:
        - title: Gift name
        - description: 2-3 sentence description
        - reason: Why this gift is perfect for them (2-3 sentences)
        - confidence: Match confidence percentage (80-95)
        - tags: Array of 3-4 relevant tags
        
        Focus on thoughtful, unique gifts that show understanding of the recipient.
      `

      const completion = await mockOpenAI.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a thoughtful gift recommendation expert who understands the nuances of relationships and occasions."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      })

      const recommendationsText = completion.choices[0].message.content
      const parsedRecommendations = JSON.parse(recommendationsText)
      
      setRecommendations(parsedRecommendations)
    } catch (err) {
      console.error('Error generating recommendations:', err)
      setError('Failed to generate recommendations. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return {
    recommendations,
    isLoading,
    error,
    generateRecommendations
  }
}