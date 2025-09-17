import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const occasionOptions = [
  'Birthday',
  'Anniversary',
  'New Pet Parent',
  'Remote Team Celebration',
  'Self-Care Sunday',
  'Apology Gift',
  'Graduation',
  'New Job',
  'Housewarming',
  'Get Well Soon',
  'Thank You',
  'Just Because'
]

export function OccasionFilter({ 
  variant = 'dropdown',
  onFilterChange,
  selectedOccasions = []
}) {
  const [isOpen, setIsOpen] = useState(false)

  const handleToggleOccasion = (occasion) => {
    const newSelection = selectedOccasions.includes(occasion)
      ? selectedOccasions.filter(o => o !== occasion)
      : [...selectedOccasions, occasion]
    
    if (onFilterChange) {
      onFilterChange(newSelection)
    }
  }

  if (variant === 'tags') {
    return (
      <div className="flex flex-wrap gap-2">
        {occasionOptions.map((occasion) => (
          <button
            key={occasion}
            onClick={() => handleToggleOccasion(occasion)}
            className={`px-3 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedOccasions.includes(occasion)
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-textSecondary hover:bg-gray-200'
            }`}
          >
            {occasion}
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-4 py-3 bg-surface border border-gray-200 rounded-lg text-left focus:outline-none focus:ring-2 focus:ring-primary"
      >
        <span className="text-textPrimary">
          {selectedOccasions.length > 0 
            ? `${selectedOccasions.length} occasion${selectedOccasions.length > 1 ? 's' : ''} selected`
            : 'Select occasions'
          }
        </span>
        <ChevronDown className={`w-5 h-5 text-textSecondary transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-surface border border-gray-200 rounded-lg shadow-card z-20 max-h-64 overflow-y-auto">
          {occasionOptions.map((occasion) => (
            <label
              key={occasion}
              className="flex items-center px-4 py-3 hover:bg-gray-50 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedOccasions.includes(occasion)}
                onChange={() => handleToggleOccasion(occasion)}
                className="mr-3 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              />
              <span className="text-textPrimary">{occasion}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  )
}