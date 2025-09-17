import React from 'react'
import { NavigationMenu } from './NavigationMenu'

export function AppShell({ children, variant = 'default' }) {
  const shellClasses = variant === 'glass' 
    ? 'min-h-screen bg-gradient-to-br from-warm-50 to-warm-100 backdrop-blur-sm'
    : 'min-h-screen bg-bg'

  return (
    <div className={shellClasses}>
      <NavigationMenu />
      <main className="pt-16">
        {children}
      </main>
    </div>
  )
}