import React, { useState } from 'react'
import { TrendingUp, Users, FlaskConical, Target, BarChart3, ArrowUpRight, Plus } from 'lucide-react'
import MetricCard from '../components/MetricCard'
import ExperimentCard from '../components/ExperimentCard'
import ArchetypeCard from '../components/ArchetypeCard'

export default function Dashboard() {
  const [experiments] = useState([
    {
      id: 1,
      name: 'Homepage CTA Button Color',
      hypothesis: 'Changing the CTA button from blue to orange will increase conversions by 15%',
      status: 'running',
      progress: 68,
      startDate: '2024-01-15',
      estimatedCompletion: '2024-02-01',
      metrics: { visitors: 1247, conversions: 89, conversionRate: 7.1 }
    },
    {
      id: 2,
      name: 'Onboarding Flow Simplification',
      hypothesis: 'Reducing onboarding steps from 5 to 3 will improve completion rate by 25%',
      status: 'completed',
      progress: 100,
      startDate: '2024-01-01',
      completedDate: '2024-01-14',
      metrics: { visitors: 2156, conversions: 324, conversionRate: 15.0 }
    },
    {
      id: 3,
      name: 'Pricing Page Social Proof',
      hypothesis: 'Adding customer testimonials will increase pricing page engagement by 20%',
      status: 'draft',
      progress: 0,
      estimatedStart: '2024-02-05',
      metrics: { estimatedImpact: 'Medium', confidence: 'High' }
    }
  ])

  const [archetypes] = useState([
    {
      id: 1,
      name: 'Tech-Savvy Startup Founder',
      description: 'Early-stage founders looking for growth tools',
      size: '34%',
      conversionRate: 12.4,
      keyCharacteristics: ['Tech background', 'Data-driven', 'Budget conscious'],
      painPoints: ['Limited resources', 'Need quick wins', 'Overwhelmed by options']
    },
    {
      id: 2,
      name: 'Enterprise Growth Manager',
      description: 'Growth professionals at established companies',
      size: '28%',
      conversionRate: 18.7,
      keyCharacteristics: ['Analytics focused', 'Team lead', 'Process oriented'],
      painPoints: ['Complex approval process', 'Integration challenges', 'Compliance concerns']
    },
    {
      id: 3,
      name: 'Marketing Agency Owner',
      description: 'Agency owners managing multiple client accounts',
      size: '22%',
      conversionRate: 9.8,
      keyCharacteristics: ['Client-focused', 'ROI driven', 'Scalability needs'],
      painPoints: ['Client reporting', 'Multi-account management', 'Proving value']
    }
  ])

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Growth Dashboard</h1>
          <p className="text-dark-text-secondary">Monitor your experiments and customer insights</p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Experiment</span>
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Active Experiments"
          value="12"
          change="+3"
          changeType="positive"
          icon={FlaskConical}
        />
        <MetricCard
          title="Conversion Rate"
          value="8.4%"
          change="+1.2%"
          changeType="positive"
          icon={Target}
        />
        <MetricCard
          title="Customer Archetypes"
          value="5"
          change="New insights"
          changeType="neutral"
          icon={Users}
        />
        <MetricCard
          title="Growth Score"
          value="87"
          change="+12"
          changeType="positive"
          icon={TrendingUp}
        />
      </div>

      {/* Active Experiments */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-dark-text">Active Experiments</h2>
          <button className="text-primary hover:text-primary/80 flex items-center space-x-1">
            <span>View All</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {experiments.filter(exp => exp.status === 'running').map((experiment) => (
            <ExperimentCard key={experiment.id} experiment={experiment} />
          ))}
        </div>
      </div>

      {/* Customer Archetypes */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-dark-text">Customer Archetypes</h2>
          <button className="text-primary hover:text-primary/80 flex items-center space-x-1">
            <span>View All</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {archetypes.map((archetype) => (
            <ArchetypeCard key={archetype.id} archetype={archetype} />
          ))}
        </div>
      </div>

      {/* Performance Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-dark-text">Growth Performance</h3>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 text-sm bg-primary text-white rounded-md">7D</button>
            <button className="px-3 py-1 text-sm text-dark-text-secondary hover:text-dark-text">30D</button>
            <button className="px-3 py-1 text-sm text-dark-text-secondary hover:text-dark-text">90D</button>
          </div>
        </div>
        
        <div className="h-64 bg-dark-surface rounded-lg flex items-end justify-between p-6">
          {[65, 78, 84, 72, 91, 88, 95, 103, 97, 112, 108, 125, 118, 134].map((height, i) => (
            <div
              key={i}
              className="bg-gradient-to-t from-primary to-accent rounded-sm flex-1 mx-1 min-h-[20px]"
              style={{ height: `${(height / 134) * 100}%` }}
            ></div>
          ))}
        </div>
        
        <div className="flex items-center justify-between mt-4 text-sm text-dark-text-secondary">
          <span>Jan 1</span>
          <span>Today</span>
        </div>
      </div>
    </div>
  )
}