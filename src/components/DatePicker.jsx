import React, { useState } from 'react'
import { Calendar, Clock } from 'lucide-react'
import { format, addDays } from 'date-fns'

export function DatePicker({ onDateSelect, selectedDate, variant = 'default' }) {
  const [isOpen, setIsOpen] = useState(false)
  
  const quickOptions = [
    { label: 'Today', date: new Date() },
    { label: 'Tomorrow', date: addDays(new Date(), 1) },
    { label: 'This Weekend', date: addDays(new Date(), 6 - new Date().getDay()) },
    { label: 'Next Week', date: addDays(new Date(), 7) },
  ]

  const handleDateSelect = (date) => {
    if (onDateSelect) {
      onDateSelect(date)
    }
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-3 bg-surface border border-gray-200 rounded-lg text-left focus:outline-none focus:ring-2 focus:ring-primary w-full"
      >
        <Calendar className="w-5 h-5 text-textSecondary" />
        <span className="text-textPrimary">
          {selectedDate ? format(selectedDate, 'MMM dd, yyyy') : 'Select delivery date'}
        </span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-surface border border-gray-200 rounded-lg shadow-card z-20">
          <div className="p-4 space-y-3">
            <h4 className="font-medium text-textPrimary">Quick Options</h4>
            {quickOptions.map((option, index) => (
              <button
                key={index}
                onClick={() => handleDateSelect(option.date)}
                className="flex items-center space-x-3 w-full px-3 py-2 text-left hover:bg-gray-50 rounded-md"
              >
                <Clock className="w-4 h-4 text-textSecondary" />
                <div>
                  <span className="text-textPrimary">{option.label}</span>
                  <p className="text-sm text-textSecondary">{format(option.date, 'MMM dd, yyyy')}</p>
                </div>
              </button>
            ))}
            
            <div className="border-t pt-3 mt-3">
              <input
                type="date"
                onChange={(e) => handleDateSelect(new Date(e.target.value))}
                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                min={format(new Date(), 'yyyy-MM-dd')}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}