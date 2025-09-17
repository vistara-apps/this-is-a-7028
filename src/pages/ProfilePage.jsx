import React, { useState } from 'react'
import { User, Settings, Heart, Calendar, Bell, CreditCard, LogOut } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import { GiftCard } from '../components/GiftCard'
import { DatePicker } from '../components/DatePicker'

export function ProfilePage() {
  const { state } = useApp()
  const [activeTab, setActiveTab] = useState('profile')
  const [editMode, setEditMode] = useState(false)
  const [profileData, setProfileData] = useState({
    name: state.user?.name || '',
    email: state.user?.email || '',
    preferences: state.user?.preferences || [],
    notifications: {
      email: true,
      push: false,
      reminders: true
    }
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'saved', label: 'Saved Gifts', icon: Heart },
    { id: 'reminders', label: 'Reminders', icon: Calendar },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'billing', label: 'Billing', icon: CreditCard }
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="heading text-xl">Profile Information</h2>
              <button
                onClick={() => setEditMode(!editMode)}
                className="btn-outline text-sm"
              >
                {editMode ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                  disabled={!editMode}
                  className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                  disabled={!editMode}
                  className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Gift Preferences
              </label>
              <div className="flex flex-wrap gap-2">
                {['modern', 'vintage', 'tech', 'eco-friendly', 'handmade', 'luxury', 'practical', 'creative'].map((pref) => (
                  <button
                    key={pref}
                    onClick={() => {
                      if (!editMode) return
                      setProfileData(prev => ({
                        ...prev,
                        preferences: prev.preferences.includes(pref)
                          ? prev.preferences.filter(p => p !== pref)
                          : [...prev.preferences, pref]
                      }))
                    }}
                    disabled={!editMode}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      profileData.preferences.includes(pref)
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-textSecondary hover:bg-gray-200'
                    } ${!editMode ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    {pref}
                  </button>
                ))}
              </div>
            </div>

            {editMode && (
              <div className="flex space-x-3">
                <button className="btn-primary">Save Changes</button>
                <button 
                  onClick={() => setEditMode(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )

      case 'saved':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="heading text-xl">Saved Gifts</h2>
              <span className="text-textSecondary">{state.savedGifts.length} items</span>
            </div>

            {state.savedGifts.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <Heart className="w-12 h-12 text-textSecondary mx-auto opacity-50" />
                <h3 className="heading text-lg text-textSecondary">No saved gifts yet</h3>
                <p className="text-textSecondary">Start browsing and save gifts you love!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {state.savedGifts.map((gift) => (
                  <GiftCard key={gift.id} gift={gift} variant="compact" />
                ))}
              </div>
            )}
          </div>
        )

      case 'reminders':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="heading text-xl">Gift Reminders</h2>
              <button className="btn-primary">Add Reminder</button>
            </div>

            <div className="space-y-4">
              {[
                { id: 1, event: "Sarah's Birthday", date: "March 15, 2024", status: "upcoming" },
                { id: 2, event: "Anniversary", date: "April 20, 2024", status: "upcoming" },
                { id: 3, event: "Mom's Day", date: "May 12, 2024", status: "future" }
              ].map((reminder) => (
                <div key={reminder.id} className="card flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${
                      reminder.status === 'upcoming' ? 'bg-accent' : 'bg-gray-300'
                    }`}></div>
                    <div>
                      <h3 className="font-medium text-textPrimary">{reminder.event}</h3>
                      <p className="text-sm text-textSecondary">{reminder.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="btn-ghost text-sm">Edit</button>
                    <button className="btn-ghost text-sm text-red-500">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'settings':
        return (
          <div className="space-y-6">
            <h2 className="heading text-xl">Settings</h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-textPrimary mb-4">Notifications</h3>
                <div className="space-y-3">
                  {[
                    { key: 'email', label: 'Email notifications', description: 'Receive gift recommendations and reminders via email' },
                    { key: 'push', label: 'Push notifications', description: 'Get notified on your device for important dates' },
                    { key: 'reminders', label: 'Gift reminders', description: 'Receive proactive gift suggestions before occasions' }
                  ].map((setting) => (
                    <div key={setting.key} className="flex items-center justify-between py-2">
                      <div>
                        <p className="font-medium text-textPrimary">{setting.label}</p>
                        <p className="text-sm text-textSecondary">{setting.description}</p>
                      </div>
                      <button
                        onClick={() => setProfileData(prev => ({
                          ...prev,
                          notifications: {
                            ...prev.notifications,
                            [setting.key]: !prev.notifications[setting.key]
                          }
                        }))}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          profileData.notifications[setting.key] ? 'bg-primary' : 'bg-gray-200'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            profileData.notifications[setting.key] ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="font-medium text-textPrimary mb-4">Account</h3>
                <div className="space-y-3">
                  <button className="w-full text-left p-3 bg-surface rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-textPrimary">Export my data</span>
                      <span className="text-textSecondary">→</span>
                    </div>
                  </button>
                  <button className="w-full text-left p-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
                    <div className="flex items-center justify-between">
                      <span>Delete account</span>
                      <span>→</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )

      case 'billing':
        return (
          <div className="space-y-6">
            <h2 className="heading text-xl">Billing & Subscription</h2>

            <div className="card bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-textPrimary">Premium Plan</h3>
                  <p className="text-textSecondary">$15/month • Renews on March 15, 2024</p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                    Active
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium text-textPrimary">Payment Method</h3>
              <div className="card border border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-6 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
                      VISA
                    </div>
                    <div>
                      <p className="font-medium text-textPrimary">•••• •••• •••• 4242</p>
                      <p className="text-sm text-textSecondary">Expires 12/27</p>
                    </div>
                  </div>
                  <button className="btn-ghost text-sm">Update</button>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium text-textPrimary">Billing History</h3>
              <div className="space-y-2">
                {[
                  { date: 'Feb 15, 2024', amount: '$15.00', status: 'Paid' },
                  { date: 'Jan 15, 2024', amount: '$15.00', status: 'Paid' },
                  { date: 'Dec 15, 2023', amount: '$15.00', status: 'Paid' }
                ].map((invoice, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <div>
                      <p className="font-medium text-textPrimary">{invoice.date}</p>
                      <p className="text-sm text-textSecondary">Premium subscription</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-textPrimary">{invoice.amount}</p>
                      <p className="text-sm text-accent">{invoice.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button className="btn-outline">Manage Subscription</button>
              <button className="btn-ghost text-red-500">Cancel Subscription</button>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="display text-3xl text-textPrimary mb-2">Profile</h1>
            <p className="text-textSecondary">Manage your account and preferences</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="card space-y-2">
                {tabs.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === id
                        ? 'bg-primary text-white'
                        : 'text-textSecondary hover:text-textPrimary hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{label}</span>
                  </button>
                ))}
                
                <div className="border-t pt-2 mt-4">
                  <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left text-red-500 hover:bg-red-50 transition-colors">
                    <LogOut className="w-5 h-5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="card">
                {renderTabContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}