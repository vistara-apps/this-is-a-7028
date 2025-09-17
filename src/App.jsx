import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { HomePage } from './pages/HomePage'
import { FindGiftPage } from './pages/FindGiftPage'
import { OccasionsPage } from './pages/OccasionsPage'
import { SubscriptionPage } from './pages/SubscriptionPage'
import { ProfilePage } from './pages/ProfilePage'

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/find-gift" element={<FindGiftPage />} />
        <Route path="/occasions" element={<OccasionsPage />} />
        <Route path="/subscription" element={<SubscriptionPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </AppShell>
  )
}

export default App