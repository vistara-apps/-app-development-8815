import React, { useState } from 'react'
import { Plus, Filter, Search, Play, Pause, BarChart3 } from 'lucide-react'
import ExperimentCard from '../components/ExperimentCard'

export default function Experiments() {
  const [experiments] = useState([
    {
      id: 1,
      name: 'Homepage CTA Button Color',
      hypothesis: 'Changing the CTA button from blue to orange will increase conversions by 15%',
      status: 'running',
      progress: 68,
      startDate: '2024-01-15',
      estimatedCompletion: '2024-02-01',
      metrics: { visitors: 1247, conversions: 89, conversionRate: 7.1 },
      priority: 'high',
      category: 'Conversion'
    },
    {
      id: 2,
      name: 'Onboarding Flow Simplification',
      hypothesis: 'Reducing onboarding steps from 5 to 3 will improve completion rate by 25%',
      status: 'completed',
      progress: 100,
      startDate: '2024-01-01',
      completedDate: '2024-01-14',
      metrics: { visitors: 2156, conversions: 324, conversionRate: 15.0 },
      priority: 'high',
      category: 'Onboarding'
    },
    {
      id: 3,
      name: 'Pricing Page Social Proof',
      hypothesis: 'Adding customer testimonials will increase pricing page engagement by 20%',
      status: 'draft',
      progress: 0,
      estimatedStart: '2024-02-05',
      metrics: { estimatedImpact: 'Medium', confidence: 'High' },
      priority: 'medium',
      category: 'Engagement'
    },
    {
      id: 4,
      name: 'Email Subject Line Optimization',
      hypothesis: 'Personalizing email subject lines will improve open rates by 30%',
      status: 'running',
      progress: 34,
      startDate: '2024-01-20',
      estimatedCompletion: '2024-02-10',
      metrics: { emails: 5000, opens: 1850, openRate: 37.0 },
      priority: 'medium',
      category: 'Email Marketing'
    },
    {
      id: 5,
      name: 'Mobile App Push Notification Timing',
      hypothesis: 'Sending push notifications at 7 PM instead of 9 AM will increase engagement by 40%',
      status: 'paused',
      progress: 12,
      startDate: '2024-01-18',
      metrics: { notifications: 1200, clicks: 96, clickRate: 8.0 },
      priority: 'low',
      category: 'Mobile'
    }
  ])

  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredExperiments = experiments.filter(exp => {
    const matchesFilter = filter === 'all' || exp.status === filter
    const matchesSearch = exp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exp.hypothesis.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return 'text-green-400'
      case 'completed': return 'text-blue-400'
      case 'paused': return 'text-yellow-400'
      case 'draft': return 'text-gray-400'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Experiments</h1>
          <p className="text-dark-text-secondary">Manage and track your growth experiments</p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Create Experiment</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-text-secondary w-4 h-4" />
          <input
            type="text"
            placeholder="Search experiments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10 w-full"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-dark-text-secondary" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input"
          >
            <option value="all">All Status</option>
            <option value="running">Running</option>
            <option value="completed">Completed</option>
            <option value="paused">Paused</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Experiments Grid */}
      <div className="space-y-4">
        {filteredExperiments.map((experiment) => (
          <div key={experiment.id} className="card">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-dark-text">{experiment.name}</h3>
                    <span className={`text-sm font-medium ${getStatusColor(experiment.status)}`}>
                      {experiment.status.charAt(0).toUpperCase() + experiment.status.slice(1)}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      experiment.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                      experiment.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {experiment.priority} priority
                    </span>
                    <span className="px-2 py-1 text-xs bg-dark-surface text-dark-text-secondary rounded-full">
                      {experiment.category}
                    </span>
                  </div>
                </div>
                
                <p className="text-dark-text-secondary">{experiment.hypothesis}</p>
                
                {experiment.status === 'running' && (
                  <div className="space-y-1">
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
              </div>
              
              <div className="flex items-center space-x-3">
                {experiment.status === 'running' && (
                  <button className="p-2 hover:bg-dark-surface rounded-md transition-colors">
                    <Pause className="w-4 h-4 text-dark-text-secondary" />
                  </button>
                )}
                {experiment.status === 'paused' && (
                  <button className="p-2 hover:bg-dark-surface rounded-md transition-colors">
                    <Play className="w-4 h-4 text-green-400" />
                  </button>
                )}
                <button className="p-2 hover:bg-dark-surface rounded-md transition-colors">
                  <BarChart3 className="w-4 h-4 text-dark-text-secondary" />
                </button>
                <button className="btn-outline">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredExperiments.length === 0 && (
        <div className="text-center py-12">
          <FlaskConical className="w-12 h-12 text-dark-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-dark-text mb-2">No experiments found</h3>
          <p className="text-dark-text-secondary">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  )
}