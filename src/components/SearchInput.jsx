import React, { useState } from 'react'
import { Search, X } from 'lucide-react'

export function SearchInput({ 
  placeholder = "Search for gifts, occasions, or ideas...", 
  variant = 'default',
  onSearch,
  suggestions = []
}) {
  const [value, setValue] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (onSearch && value.trim()) {
      onSearch(value.trim())
    }
  }

  const handleClear = () => {
    setValue('')
    setShowSuggestions(false)
  }

  return (
    <div className="relative w-full max-w-2xl">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textSecondary" />
          <input
            type="text"
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              setShowSuggestions(e.target.value.length > 0 && suggestions.length > 0)
            }}
            placeholder={placeholder}
            className="w-full pl-10 pr-10 py-3 bg-surface border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          {value && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-textSecondary hover:text-textPrimary"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </form>

      {/* Suggestions */}
      {showSuggestions && variant === 'withSuggestions' && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-surface border border-gray-200 rounded-lg shadow-card z-10">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => {
                setValue(suggestion)
                setShowSuggestions(false)
                if (onSearch) onSearch(suggestion)
              }}
              className="w-full px-4 py-2 text-left hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}