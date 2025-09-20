import React, { useState } from 'react'
import { 
  Play, 
  Brain, 
  Database, 
  Send, 
  MessageSquare, 
  FileText, 
  Calendar, 
  Mail,
  Webhook,
  Filter,
  Repeat,
  Clock
} from 'lucide-react'

const ComponentLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'triggers', name: 'Triggers' },
    { id: 'ai', name: 'AI & LLM' },
    { id: 'data', name: 'Data' },
    { id: 'actions', name: 'Actions' },
    { id: 'logic', name: 'Logic' }
  ]

  const components = [
    // Triggers
    {
      id: 'webhook-trigger',
      name: 'Webhook',
      category: 'triggers',
      type: 'trigger',
      icon: Webhook,
      description: 'Trigger workflow via HTTP webhook'
    },
    {
      id: 'schedule-trigger',
      name: 'Schedule',
      category: 'triggers',
      type: 'trigger',
      icon: Clock,
      description: 'Run workflow on a schedule'
    },
    
    // AI & LLM
    {
      id: 'openai-chat',
      name: 'OpenAI Chat',
      category: 'ai',
      type: 'ai',
      icon: Brain,
      description: 'Generate responses using GPT models'
    },
    {
      id: 'text-classifier',
      name: 'Text Classifier',
      category: 'ai',
      type: 'ai',
      icon: Filter,
      description: 'Classify text into categories'
    },
    {
      id: 'sentiment-analysis',
      name: 'Sentiment Analysis',
      category: 'ai',
      type: 'ai',
      icon: Brain,
      description: 'Analyze text sentiment'
    },
    
    // Data
    {
      id: 'notion-read',
      name: 'Notion Reader',
      category: 'data',
      type: 'data',
      icon: Database,
      description: 'Read data from Notion database'
    },
    {
      id: 'airtable-read',
      name: 'Airtable Reader',
      category: 'data',
      type: 'data',
      icon: Database,
      description: 'Read data from Airtable base'
    },
    {
      id: 'google-sheets',
      name: 'Google Sheets',
      category: 'data',
      type: 'data',
      icon: FileText,
      description: 'Read/write Google Sheets data'
    },
    
    // Actions
    {
      id: 'send-email',
      name: 'Send Email',
      category: 'actions',
      type: 'action',
      icon: Mail,
      description: 'Send email via SMTP or service'
    },
    {
      id: 'slack-message',
      name: 'Slack Message',
      category: 'actions',
      type: 'action',
      icon: MessageSquare,
      description: 'Send message to Slack channel'
    },
    {
      id: 'create-calendar',
      name: 'Create Calendar Event',
      category: 'actions',
      type: 'action',
      icon: Calendar,
      description: 'Create calendar event'
    },
    
    // Logic
    {
      id: 'condition',
      name: 'Condition',
      category: 'logic',
      type: 'logic',
      icon: Filter,
      description: 'Branch workflow based on conditions'
    },
    {
      id: 'loop',
      name: 'Loop',
      category: 'logic',
      type: 'logic',
      icon: Repeat,
      description: 'Repeat actions for each item'
    }
  ]

  const filteredComponents = components.filter(component => {
    const matchesSearch = component.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         component.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || component.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const onDragStart = (event, component) => {
    event.dataTransfer.setData('application/reactflow', 'custom')
    event.dataTransfer.setData('application/json', JSON.stringify({
      label: component.name,
      type: component.type,
      icon: component.icon.name,
      description: component.description
    }))
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'trigger': return 'bg-green-100 text-green-700 border-green-200'
      case 'ai': return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'data': return 'bg-purple-100 text-purple-700 border-purple-200'
      case 'action': return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'logic': return 'bg-gray-100 text-gray-700 border-gray-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-text-primary mb-4">Component Library</h2>
        
        {/* Search */}
        <input
          type="text"
          placeholder="Search components..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />
        
        {/* Categories */}
        <div className="flex flex-wrap gap-2 mt-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 py-1 text-xs rounded-full transition-colors ${
                selectedCategory === category.id
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Components */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-3">
          {filteredComponents.map((component) => {
            const IconComponent = component.icon
            return (
              <div
                key={component.id}
                draggable
                onDragStart={(event) => onDragStart(event, component)}
                className={`p-3 border-2 border-dashed rounded-lg cursor-move hover:shadow-md transition-all ${getTypeColor(component.type)} node-drag`}
              >
                <div className="flex items-start space-x-3">
                  <div className="p-1">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm truncate">{component.name}</h3>
                    <p className="text-xs opacity-75 mt-1 leading-tight">{component.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <p className="text-xs text-text-secondary text-center">
          Drag components to the canvas to build your workflow
        </p>
      </div>
    </div>
  )
}

export default ComponentLibrary