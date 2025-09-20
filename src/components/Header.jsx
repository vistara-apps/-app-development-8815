import React from 'react'
import { Bell, Search, User } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-dark-surface border-b border-dark-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-text-secondary w-4 h-4" />
            <input
              type="text"
              placeholder="Search experiments, archetypes..."
              className="input pl-10 w-80"
            />
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-dark-card rounded-md transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium">John Doe</span>
          </div>
        </div>
      </div>
    </header>
  )
}