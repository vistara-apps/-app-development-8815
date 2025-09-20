import React from 'react'
import { NavLink } from 'react-router-dom'
import { BarChart3, Users, FlaskConical, Settings, Zap } from 'lucide-react'

const navItems = [
  { to: '/app', icon: BarChart3, label: 'Dashboard', exact: true },
  { to: '/app/experiments', icon: FlaskConical, label: 'Experiments' },
  { to: '/app/archetypes', icon: Users, label: 'Customer Archetypes' },
]

export default function Sidebar() {
  return (
    <div className="w-64 bg-dark-surface border-r border-dark-border flex flex-col">
      <div className="p-6 border-b border-dark-border">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-md flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold">GrowthPilot</span>
        </div>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.exact}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary border-r-2 border-primary'
                      : 'text-dark-text-secondary hover:text-dark-text hover:bg-dark-card'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-dark-border">
        <button className="flex items-center space-x-3 px-3 py-2 w-full text-dark-text-secondary hover:text-dark-text hover:bg-dark-card rounded-md transition-colors">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </div>
    </div>
  )
}