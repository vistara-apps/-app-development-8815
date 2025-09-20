import React from 'react'

export default function MetricCard({ title, value, change, changeType, icon: Icon }) {
  const getChangeColor = (type) => {
    switch (type) {
      case 'positive': return 'text-green-400'
      case 'negative': return 'text-red-400'
      default: return 'text-dark-text-secondary'
    }
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-dark-text-secondary text-sm">{title}</p>
          <p className="text-2xl font-bold text-dark-text">{value}</p>
          <p className={`text-sm ${getChangeColor(changeType)}`}>{change}</p>
        </div>
        <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  )
}