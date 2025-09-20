import React from 'react'
import { Users, TrendingUp } from 'lucide-react'

export default function ArchetypeCard({ archetype }) {
  return (
    <div className="card space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-dark-text">{archetype.name}</h3>
          <p className="text-dark-text-secondary text-sm">{archetype.description}</p>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-dark-text">{archetype.size}</div>
          <div className="text-xs text-dark-text-secondary">of customers</div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-dark-surface rounded-lg p-3">
          <div className="text-lg font-semibold text-dark-text">{archetype.conversionRate}%</div>
          <div className="text-xs text-dark-text-secondary">Conversion Rate</div>
        </div>
        <div className="bg-dark-surface rounded-lg p-3">
          <div className="text-lg font-semibold text-green-400">+12%</div>
          <div className="text-xs text-dark-text-secondary">Growth</div>
        </div>
      </div>
      
      <div>
        <h4 className="font-medium text-dark-text mb-2 text-sm">Key Characteristics</h4>
        <div className="flex flex-wrap gap-1">
          {archetype.keyCharacteristics.slice(0, 3).map((char, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
            >
              {char}
            </span>
          ))}
        </div>
      </div>
      
      <div>
        <h4 className="font-medium text-dark-text mb-2 text-sm">Pain Points</h4>
        <div className="flex flex-wrap gap-1">
          {archetype.painPoints.slice(0, 2).map((pain, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-red-500/10 text-red-400 text-xs rounded-md"
            >
              {pain}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}