import React from 'react'
import { Calendar, Users, TrendingUp } from 'lucide-react'

export default function ExperimentCard({ experiment }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return 'text-green-400 bg-green-400/10'
      case 'completed': return 'text-blue-400 bg-blue-400/10'
      case 'paused': return 'text-yellow-400 bg-yellow-400/10'
      case 'draft': return 'text-gray-400 bg-gray-400/10'
      default: return 'text-gray-400 bg-gray-400/10'
    }
  }

  return (
    <div className="card space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-dark-text">{experiment.name}</h3>
          <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(experiment.status)}`}>
            {experiment.status.charAt(0).toUpperCase() + experiment.status.slice(1)}
          </span>
        </div>
      </div>
      
      <p className="text-dark-text-secondary text-sm">{experiment.hypothesis}</p>
      
      {experiment.status === 'running' && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-dark-text-secondary">Progress</span>
            <span className="text-dark-text">{experiment.progress}%</span>
          </div>
          <div className="w-full bg-dark-surface rounded-full h-2">
            <div
              className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${experiment.progress}%` }}
            ></div>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-3 gap-4 text-sm">
        <div className="flex items-center space-x-1">
          <Calendar className="w-4 h-4 text-dark-text-secondary" />
          <span className="text-dark-text-secondary">
            {experiment.status === 'completed' ? experiment.completedDate : experiment.estimatedCompletion || experiment.estimatedStart}
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <Users className="w-4 h-4 text-dark-text-secondary" />
          <span className="text-dark-text-secondary">
            {experiment.metrics.visitors || experiment.metrics.emails || 'TBD'}
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <TrendingUp className="w-4 h-4 text-dark-text-secondary" />
          <span className="text-dark-text-secondary">
            {experiment.metrics.conversionRate ? `${experiment.metrics.conversionRate}%` : 
             experiment.metrics.openRate ? `${experiment.metrics.openRate}%` :
             experiment.metrics.estimatedImpact || 'TBD'}
          </span>
        </div>
      </div>
    </div>
  )
}