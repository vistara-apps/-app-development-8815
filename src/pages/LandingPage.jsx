import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, BarChart3, Users, FlaskConical, Target, TrendingUp, Zap } from 'lucide-react'

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Navigation */}
      <nav className="border-b border-dark-border bg-dark-surface/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-md flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-dark-text">GrowthPilot</span>
            </div>
            <div className="flex items-center space-x-6">
              <a href="#features" className="text-dark-text-secondary hover:text-dark-text transition-colors">Features</a>
              <a href="#pricing" className="text-dark-text-secondary hover:text-dark-text transition-colors">Pricing</a>
              <button 
                onClick={() => navigate('/app')}
                className="btn-primary"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl font-bold text-dark-text leading-tight">
                  Start up outright often,{' '}
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    and beat years of mimic
                  </span>{' '}
                  with data growth actions
                </h1>
                <p className="text-xl text-dark-text-secondary leading-relaxed">
                  Your AI-Powered Growth Operating System that identifies customer archetypes, 
                  generates experiments, and accelerates startup growth with data-driven insights.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => navigate('/app')}
                  className="btn-primary flex items-center space-x-2"
                >
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button className="btn-outline">
                  Watch Demo
                </button>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-dark-text-secondary">
                <span>✓ Free 14-day trial</span>
                <span>✓ No credit card required</span>
                <span>✓ GA4 integration</span>
              </div>
            </div>
            
            {/* Dashboard Preview */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-3xl"></div>
              <div className="relative bg-dark-card border border-dark-border rounded-2xl p-6 shadow-dark-modal">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-dark-text">Growth Analytics</h3>
                    <div className="flex items-center space-x-1 text-accent">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-sm">+24%</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-dark-surface rounded-lg p-4">
                      <div className="text-2xl font-bold text-dark-text">127</div>
                      <div className="text-sm text-dark-text-secondary">Active Experiments</div>
                    </div>
                    <div className="bg-dark-surface rounded-lg p-4">
                      <div className="text-2xl font-bold text-accent">89%</div>
                      <div className="text-sm text-dark-text-secondary">Success Rate</div>
                    </div>
                  </div>
                  
                  <div className="h-32 bg-dark-surface rounded-lg flex items-end justify-between p-4">
                    {[40, 65, 45, 70, 55, 80, 60].map((height, i) => (
                      <div
                        key={i}
                        className="bg-gradient-to-t from-primary to-accent rounded-sm w-6"
                        style={{ height: `${height}%` }}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-dark-surface/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-dark-text">Accelerate Growth with AI</h2>
            <p className="text-xl text-dark-text-secondary max-w-3xl mx-auto">
              Discover customer insights, prioritize experiments, and scale growth with our comprehensive AI platform
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: 'AI Customer Archetypes',
                description: 'Automatically identify and analyze ideal customer profiles with AI-powered segmentation'
              },
              {
                icon: FlaskConical,
                title: 'Smart Experiment Builder',
                description: 'Generate data-driven hypotheses and A/B tests based on customer insights'
              },
              {
                icon: Target,
                title: 'RICE/ML Prioritization',
                description: 'Focus on high-impact experiments with ML-enhanced priority scoring'
              },
              {
                icon: BarChart3,
                title: 'Automated Tracking',
                description: 'Track performance and get digestible insights from your experiments'
              },
              {
                icon: TrendingUp,
                title: 'GA4 Integration',
                description: 'Seamlessly connect with Google Analytics 4 for unified analytics'
              },
              {
                icon: Zap,
                title: 'Strategy Playbooks',
                description: 'Generate actionable strategy documents from experiment outcomes'
              }
            ].map((feature, index) => (
              <div key={index} className="card group hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-dark-text mb-2">{feature.title}</h3>
                <p className="text-dark-text-secondary">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-dark-text">Simple, Transparent Pricing</h2>
            <p className="text-xl text-dark-text-secondary">Choose the plan that fits your growth stage</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: 'Free',
                description: 'Perfect for getting started',
                features: ['5 experiments/month', 'Basic customer archetypes', 'GA4 integration', 'Email support']
              },
              {
                name: 'Pro',
                price: '$49',
                description: 'For growing teams',
                features: ['Unlimited experiments', 'Advanced AI insights', 'Priority support', 'Custom integrations'],
                popular: true
              },
              {
                name: 'Growth',
                price: '$199',
                description: 'For scaling companies',
                features: ['Everything in Pro', 'White-label options', 'Dedicated support', 'Custom AI models']
              }
            ].map((plan, index) => (
              <div key={index} className={`card relative ${plan.popular ? 'border-primary' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-bold text-dark-text">{plan.name}</h3>
                  <div className="space-y-1">
                    <span className="text-4xl font-bold text-dark-text">{plan.price}</span>
                    {plan.price !== 'Free' && <span className="text-dark-text-secondary">/month</span>}
                  </div>
                  <p className="text-dark-text-secondary">{plan.description}</p>
                  <button className={plan.popular ? 'btn-primary w-full' : 'btn-outline w-full'}>
                    Get Started
                  </button>
                  <ul className="space-y-2 text-left">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <span className="text-accent">✓</span>
                        <span className="text-dark-text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-surface border-t border-dark-border py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-md flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-dark-text">GrowthPilot</span>
            </div>
            <p className="text-dark-text-secondary">© 2024 GrowthPilot. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}