import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  subscription: null,
  currentOccasion: null,
  giftRecommendations: [],
  savedGifts: [],
  reminders: [],
  isLoading: false,
  error: null,
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_SUBSCRIPTION':
      return { ...state, subscription: action.payload }
    case 'SET_CURRENT_OCCASION':
      return { ...state, currentOccasion: action.payload }
    case 'SET_GIFT_RECOMMENDATIONS':
      return { ...state, giftRecommendations: action.payload }
    case 'ADD_SAVED_GIFT':
      return { ...state, savedGifts: [...state.savedGifts, action.payload] }
    case 'REMOVE_SAVED_GIFT':
      return { 
        ...state, 
        savedGifts: state.savedGifts.filter(gift => gift.id !== action.payload) 
      }
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    case 'ADD_REMINDER':
      return { ...state, reminders: [...state.reminders, action.payload] }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Mock user authentication
  useEffect(() => {
    const mockUser = {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      preferences: ['modern', 'tech', 'eco-friendly'],
      linkedSocialProfiles: []
    }
    dispatch({ type: 'SET_USER', payload: mockUser })
    
    const mockSubscription = {
      tier: 'premium',
      status: 'active',
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    }
    dispatch({ type: 'SET_SUBSCRIPTION', payload: mockSubscription })
  }, [])

  const value = {
    state,
    dispatch,
    // Helper functions
    setCurrentOccasion: (occasion) => dispatch({ type: 'SET_CURRENT_OCCASION', payload: occasion }),
    saveGift: (gift) => dispatch({ type: 'ADD_SAVED_GIFT', payload: gift }),
    removeSavedGift: (giftId) => dispatch({ type: 'REMOVE_SAVED_GIFT', payload: giftId }),
    setLoading: (loading) => dispatch({ type: 'SET_LOADING', payload: loading }),
    setError: (error) => dispatch({ type: 'SET_ERROR', payload: error }),
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}