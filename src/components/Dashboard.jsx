import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, Play, Pause, BarChart3, Clock, DollarSign, Users, Zap } from 'lucide-react'
import { format } from 'date-fns'

const Dashboard = ({ user }) => {
  const navigate = useNavigate()
  const [workflows, setWorkflows] = useState([])
  const [executions, setExecutions] = useState([])

  useEffect(() => {
    if (!user) {
      navigate('/')
      return
    }

    // Mock data
    setWorkflows([
      {
        workflowId: '1',
        name: 'Customer Support Automation',
        description: 'Automatically categorize and respond to customer inquiries',
        status: 'active',
        lastRun: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
        totalRuns: 142,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7) // 1 week ago
      },
      {
        workflowId: '2',
        name: 'Content Generation Pipeline',
        description: 'Generate blog posts from research notes and publish to CMS',
        status: 'paused',
        lastRun: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        totalRuns: 28,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3) // 3 days ago
      }
    ])

    setExecutions([
      {
        executionId: '1',
        workflowId: '1',
        workflowName: 'Customer Support Automation',
        status: 'completed',
        startTime: new Date(Date.now() - 1000 * 60 * 15),
        endTime: new Date(Date.now() - 1000 * 60 * 13),
        cost: 0.032
      },
      {
        executionId: '2',
        workflowId: '1',
        workflowName: 'Customer Support Automation',
        status: 'running',
        startTime: new Date(Date.now() - 1000 * 60 * 5),
        cost: 0.018
      },
      {
        executionId: '3',
        workflowId: '2',
        workflowName: 'Content Generation Pipeline',
        status: 'failed',
        startTime: new Date(Date.now() - 1000 * 60 * 60 * 2),
        endTime: new Date(Date.now() - 1000 * 60 * 60 * 2 + 1000 * 60 * 3),
        cost: 0.045
      }
    ])
  }, [user, navigate])

  const stats = [
    {
      title: 'Active Workflows',
      value: workflows.filter(w => w.status === 'active').length,
      icon: <Zap className="w-5 h-5 text-accent" />,
      trend: '+2 this week'
    },
    {
      title: 'Total Executions',
      value: executions.length,
      icon: <Play className="w-5 h-5 text-primary" />,
      trend: '+12 today'
    },
    {
      title: 'Cost This Month',
      value: '$24.67',
      icon: <DollarSign className="w-5 h-5 text-yellow-500" />,
      trend: '-15% vs last month'
    },
    {
      title: 'Avg. Response Time',
      value: '2.3s',
      icon: <Clock className="w-5 h-5 text-blue-500" />,
      trend: '-0.2s improvement'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
      case 'completed':
        return 'text-green-600 bg-green-100'
      case 'paused':
        return 'text-yellow-600 bg-yellow-100'
      case 'running':
        return 'text-blue-600 bg-blue-100'
      case 'failed':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-background pt-6">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-text-primary mb-2">Dashboard</h1>
            <p className="text-text-secondary">Welcome back, {user.name}! Here's what's happening with your workflows.</p>
          </div>
          <Link
            to="/editor"
            className="mt-4 sm:mt-0 bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>New Workflow</span>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-surface rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-gray-100 rounded-lg">
                  {stat.icon}
                </div>
                <span className="text-sm text-text-secondary">{stat.trend}</span>
              </div>
              <h3 className="text-2xl font-bold text-text-primary mb-1">{stat.value}</h3>
              <p className="text-text-secondary text-sm">{stat.title}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Workflows */}
          <div className="bg-surface rounded-lg shadow-card">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-text-primary flex items-center space-x-2">
                <BarChart3 className="w-5 h-5" />
                <span>Your Workflows</span>
              </h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {workflows.map((workflow) => (
                  <div key={workflow.workflowId} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <Link 
                          to={`/editor/${workflow.workflowId}`}
                          className="text-lg font-medium text-text-primary hover:text-primary transition-colors"
                        >
                          {workflow.name}
                        </Link>
                        <p className="text-text-secondary text-sm mt-1">{workflow.description}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(workflow.status)}`}>
                        {workflow.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-text-secondary">
                      <span>Last run: {format(workflow.lastRun, 'MMM d, HH:mm')}</span>
                      <span>{workflow.totalRuns} executions</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Executions */}
          <div className="bg-surface rounded-lg shadow-card">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-text-primary flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>Recent Executions</span>
              </h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {executions.map((execution) => (
                  <div key={execution.executionId} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-text-primary">{execution.workflowName}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(execution.status)}`}>
                        {execution.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-text-secondary">
                      <span>Started: {format(execution.startTime, 'MMM d, HH:mm')}</span>
                      <span>${execution.cost.toFixed(3)}</span>
                    </div>
                    {execution.endTime && (
                      <div className="text-xs text-text-secondary mt-1">
                        Duration: {Math.round((execution.endTime - execution.startTime) / 1000)}s
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard