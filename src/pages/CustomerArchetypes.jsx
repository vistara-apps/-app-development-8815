import React, { useState } from 'react'
import { Users, TrendingUp, Target, Plus, BarChart3 } from 'lucide-react'

export default function CustomerArchetypes() {
  const [archetypes] = useState([
    {
      id: 1,
      name: 'Tech-Savvy Startup Founder',
      description: 'Early-stage founders looking for growth tools',
      size: '34%',
      conversionRate: 12.4,
      revenue: '$45,600',
      growth: '+18%',
      keyCharacteristics: ['Tech background', 'Data-driven', 'Budget conscious', 'Fast decision maker'],
      painPoints: ['Limited resources', 'Need quick wins', 'Overwhelmed by options', 'Time constraints'],
      preferredChannels: ['Product Hunt', 'Twitter', 'Tech blogs', 'Email'],
      avgOrderValue: '$89',
      lifetime: '18 months'
    },
    {
      id: 2,
      name: 'Enterprise Growth Manager',
      description: 'Growth professionals at established companies',
      size: '28%',
      conversionRate: 18.7,
      revenue: '$67,200',
      growth: '+24%',
      keyCharacteristics: ['Analytics focused', 'Team lead', 'Process oriented', 'ROI focused'],
      painPoints: ['Complex approval process', 'Integration challenges', 'Compliance concerns', 'Stakeholder alignment'],
      preferredChannels: ['LinkedIn', 'Webinars', 'Industry events', 'Email'],
      avgOrderValue: '$340',
      lifetime: '32 months'
    },
    {
      id: 3,
      name: 'Marketing Agency Owner',
      description: 'Agency owners managing multiple client accounts',
      size: '22%',
      conversionRate: 9.8,
      revenue: '$32,400',
      growth: '+12%',
      keyCharacteristics: ['Client-focused', 'ROI driven', 'Scalability needs', 'White-label interest'],
      painPoints: ['Client reporting', 'Multi-account management', 'Proving value', 'Resource allocation'],
      preferredChannels: ['Google Ads', 'Industry forums', 'Referrals', 'Content marketing'],
      avgOrderValue: '$156',
      lifetime: '24 months'
    },
    {
      id: 4,
      name: 'Solo Entrepreneur',
      description: 'Individual business owners seeking growth solutions',
      size: '16%',
      conversionRate: 7.2,
      revenue: '$18,900',
      growth: '+8%',
      keyCharacteristics: ['Cost-conscious', 'Self-service preferred', 'Learning oriented', 'Time-poor'],
      painPoints: ['Budget constraints', 'Lack of expertise', 'Too many tools', 'Learning curve'],
      preferredChannels: ['YouTube', 'Free trials', 'Community forums', 'Blog content'],
      avgOrderValue: '$42',
      lifetime: '12 months'
    }
  ])

  const getGrowthColor = (growth) => {
    const rate = parseFloat(growth.replace('%', '').replace('+', ''))
    if (rate >= 20) return 'text-green-400'
    if (rate >= 10) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Customer Archetypes</h1>
          <p className="text-dark-text-secondary">AI-powered customer segmentation and insights</p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Generate New Archetype</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-text-secondary text-sm">Total Archetypes</p>
              <p className="text-2xl font-bold text-dark-text">4</p>
            </div>
            <Users className="w-8 h-8 text-primary" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-text-secondary text-sm">Avg Conversion Rate</p>
              <p className="text-2xl font-bold text-dark-text">12.0%</p>
            </div>
            <Target className="w-8 h-8 text-accent" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-text-secondary text-sm">Total Revenue</p>
              <p className="text-2xl font-bold text-dark-text">$164K</p>
            </div>
            <BarChart3 className="w-8 h-8 text-primary" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-text-secondary text-sm">Growth Rate</p>
              <p className="text-2xl font-bold text-green-400">+15.5%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
        </div>
      </div>

      {/* Archetypes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {archetypes.map((archetype) => (
          <div key={archetype.id} className="card space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold text-dark-text">{archetype.name}</h3>
                <p className="text-dark-text-secondary">{archetype.description}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-dark-text">{archetype.size}</div>
                <div className="text-sm text-dark-text-secondary">of customers</div>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-dark-surface rounded-lg p-4">
                <div className="text-lg font-semibold text-dark-text">{archetype.conversionRate}%</div>
                <div className="text-sm text-dark-text-secondary">Conversion Rate</div>
              </div>
              <div className="bg-dark-surface rounded-lg p-4">
                <div className="text-lg font-semibold text-dark-text">{archetype.revenue}</div>
                <div className="text-sm text-dark-text-secondary">Monthly Revenue</div>
              </div>
              <div className="bg-dark-surface rounded-lg p-4">
                <div className="text-lg font-semibold text-dark-text">{archetype.avgOrderValue}</div>
                <div className="text-sm text-dark-text-secondary">Avg Order Value</div>
              </div>
              <div className="bg-dark-surface rounded-lg p-4">
                <div className={`text-lg font-semibold ${getGrowthColor(archetype.growth)}`}>
                  {archetype.growth}
                </div>
                <div className="text-sm text-dark-text-secondary">Growth Rate</div>
              </div>
            </div>

            {/* Characteristics */}
            <div>
              <h4 className="font-medium text-dark-text mb-2">Key Characteristics</h4>
              <div className="flex flex-wrap gap-2">
                {archetype.keyCharacteristics.map((char, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-primary/10 text-primary text-sm rounded-md"
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>

            {/* Pain Points */}
            <div>
              <h4 className="font-medium text-dark-text mb-2">Pain Points</h4>
              <div className="flex flex-wrap gap-2">
                {archetype.painPoints.map((pain, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-red-500/10 text-red-400 text-sm rounded-md"
                  >
                    {pain}
                  </span>
                ))}
              </div>
            </div>

            {/* Preferred Channels */}
            <div>
              <h4 className="font-medium text-dark-text mb-2">Preferred Channels</h4>
              <div className="flex flex-wrap gap-2">
                {archetype.preferredChannels.map((channel, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-accent/10 text-accent text-sm rounded-md"
                  >
                    {channel}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-2 pt-4 border-t border-dark-border">
              <button className="btn-outline text-sm">View Experiments</button>
              <button className="btn-primary text-sm">Create Campaign</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}