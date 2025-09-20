import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Zap, GitBranch, Monitor, Users, BarChart3, Rocket } from 'lucide-react'

const LandingPage = ({ setUser }) => {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    setUser({ email: 'demo@flowforge.ai', name: 'Demo User', subscriptionTier: 'free' })
    navigate('/dashboard')
  }

  const features = [
    {
      icon: <GitBranch className="w-8 h-8 text-accent" />,
      title: "Visual Flow Editor",
      description: "Drag-and-drop interface to connect modular AI blocks for building workflows"
    },
    {
      icon: <Zap className="w-8 h-8 text-accent" />,
      title: "Component Library",
      description: "Reusable AI blocks, prompt templates, and data connectors for rapid development"
    },
    {
      icon: <Rocket className="w-8 h-8 text-accent" />,
      title: "One-Click Deployment",
      description: "Deploy workflows as webhooks or applications to platforms like Vercel"
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-accent" />,
      title: "Execution Monitoring",
      description: "Track performance, costs, and detailed execution logs for optimization"
    },
    {
      icon: <Users className="w-8 h-8 text-accent" />,
      title: "Collaboration Features",
      description: "Real-time collaboration and versioning for team-based projects"
    },
    {
      icon: <Monitor className="w-8 h-8 text-accent" />,
      title: "Real-time Dashboard",
      description: "Monitor all your workflows and executions from a single interface"
    }
  ]

  return (
    <div className="min-h-screen gradient-bg">
      {/* Hero Section */}
      <div className="pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <span className="text-white/90 text-sm font-medium">
                ✨ Now in Beta - Build AI workflows visually
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Create and deploy, for<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                AI workflow automation
              </span>
            </h1>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              Visually build and deploy AI workflows, no code required. 
              Connect AI models, data sources, and automations with our intuitive drag-and-drop interface.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={handleGetStarted}
              className="bg-accent hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-200 transform hover:scale-105 glow-effect"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200">
              View Demo
            </button>
          </div>

          {/* Mock 404 Display */}
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="flex items-center justify-center space-x-8 mb-8">
                <div className="text-6xl font-bold text-white opacity-20">404</div>
                <div className="h-16 w-px bg-white/20"></div>
                <div className="text-left">
                  <h3 className="text-white text-lg font-semibold mb-2">
                    Transform complex AI logic into
                  </h3>
                  <p className="text-white/70">
                    Simple visual workflows that anyone can understand and maintain
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="bg-white/5 rounded-lg p-4">
                  <Zap className="w-8 h-8 text-accent mx-auto mb-2" />
                  <div className="text-white font-medium">AI Components</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <GitBranch className="w-8 h-8 text-accent mx-auto mb-2" />
                  <div className="text-white font-medium">Visual Editor</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <Rocket className="w-8 h-8 text-accent mx-auto mb-2" />
                  <div className="text-white font-medium">One-Click Deploy</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold text-text-primary mb-4">
              Everything you need to build AI workflows
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              From visual design to deployment and monitoring, FlowForge AI provides all the tools needed for AI automation success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-card hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">{feature.title}</h3>
                <p className="text-text-secondary leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 gradient-bg">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to automate with AI?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Join thousands of teams already building the future with FlowForge AI
          </p>
          <button
            onClick={handleGetStarted}
            className="bg-accent hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold flex items-center space-x-2 mx-auto transition-all duration-200 transform hover:scale-105"
          >
            <span>Start Building Today</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default LandingPage