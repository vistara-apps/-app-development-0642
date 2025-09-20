import React, { useState, useCallback, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  MarkerType,
} from 'reactflow'
import 'reactflow/dist/style.css'

import CustomNode from './nodes/CustomNode'
import ComponentLibrary from './ComponentLibrary'
import { Save, Play, Upload, Settings } from 'lucide-react'

const nodeTypes = {
  custom: CustomNode,
}

const initialNodes = [
  {
    id: '1',
    type: 'custom',
    position: { x: 250, y: 100 },
    data: {
      label: 'Start',
      type: 'trigger',
      icon: 'Play',
      description: 'Workflow trigger point'
    },
  },
]

const initialEdges = []

const WorkflowEditor = ({ user }) => {
  const navigate = useNavigate()
  const { workflowId } = useParams()
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [workflowName, setWorkflowName] = useState('New Workflow')
  const [isSaving, setIsSaving] = useState(false)
  const [showLibrary, setShowLibrary] = useState(true)

  useEffect(() => {
    if (!user) {
      navigate('/')
      return
    }

    if (workflowId && workflowId !== 'new') {
      // Load existing workflow
      setWorkflowName('Customer Support Automation')
      // Add more nodes for existing workflow
      setNodes([
        ...initialNodes,
        {
          id: '2',
          type: 'custom',
          position: { x: 250, y: 250 },
          data: {
            label: 'Classify Message',
            type: 'ai',
            icon: 'Brain',
            description: 'Classify customer message intent'
          },
        },
        {
          id: '3',
          type: 'custom',
          position: { x: 100, y: 400 },
          data: {
            label: 'Send to Support',
            type: 'action',
            icon: 'Send',
            description: 'Route to human support'
          },
        },
        {
          id: '4',
          type: 'custom',
          position: { x: 400, y: 400 },
          data: {
            label: 'Auto Response',
            type: 'ai',
            icon: 'MessageSquare',
            description: 'Generate automated response'
          },
        },
      ])
      setEdges([
        {
          id: 'e1-2',
          source: '1',
          target: '2',
          markerEnd: { type: MarkerType.ArrowClosed },
        },
        {
          id: 'e2-3',
          source: '2',
          target: '3',
          markerEnd: { type: MarkerType.ArrowClosed },
          label: 'Complex',
        },
        {
          id: 'e2-4',
          source: '2',
          target: '4',
          markerEnd: { type: MarkerType.ArrowClosed },
          label: 'Simple',
        },
      ])
    }
  }, [user, workflowId, navigate, setNodes, setEdges])

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, markerEnd: { type: MarkerType.ArrowClosed } }, eds)),
    [setEdges],
  )

  const onDrop = useCallback(
    (event) => {
      event.preventDefault()

      const type = event.dataTransfer.getData('application/reactflow')
      const componentData = JSON.parse(event.dataTransfer.getData('application/json'))

      if (typeof type === 'undefined' || !type) {
        return
      }

      const position = {
        x: event.clientX - 200,
        y: event.clientY - 100,
      }

      const newNode = {
        id: `${nodes.length + 1}`,
        type: 'custom',
        position,
        data: componentData,
      }

      setNodes((nds) => nds.concat(newNode))
    },
    [nodes, setNodes],
  )

  const onDragOver = useCallback((event) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
    console.log('Workflow saved:', { name: workflowName, nodes, edges })
  }

  const handleTest = () => {
    console.log('Testing workflow:', { name: workflowName, nodes, edges })
    alert('Workflow test started! Check the executions tab for results.')
  }

  const handleDeploy = () => {
    console.log('Deploying workflow:', { name: workflowName, nodes, edges })
    alert('Workflow deployed successfully! Webhook URL: https://api.flowforge.ai/webhooks/abc123')
  }

  if (!user) return null

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Toolbar */}
      <div className="bg-surface border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <input
            type="text"
            value={workflowName}
            onChange={(e) => setWorkflowName(e.target.value)}
            className="text-xl font-semibold bg-transparent border-none outline-none text-text-primary"
          />
          <span className="text-sm text-text-secondary">
            {nodes.length} nodes, {edges.length} connections
          </span>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowLibrary(!showLibrary)}
            className="px-4 py-2 border border-gray-300 rounded-md text-text-secondary hover:text-text-primary transition-colors"
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            onClick={handleTest}
            className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-md flex items-center space-x-2 transition-colors"
          >
            <Play className="w-4 h-4" />
            <span>Test</span>
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-md flex items-center space-x-2 transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Saving...' : 'Save'}</span>
          </button>
          <button
            onClick={handleDeploy}
            className="px-4 py-2 bg-accent hover:bg-green-600 text-white rounded-md flex items-center space-x-2 transition-colors"
          >
            <Upload className="w-4 h-4" />
            <span>Deploy</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Component Library */}
        {showLibrary && (
          <div className="w-80 bg-surface border-r border-gray-200 overflow-y-auto">
            <ComponentLibrary />
          </div>
        )}

        {/* Flow Editor */}
        <div className="flex-1">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            fitView
            className="bg-gray-50"
          >
            <Controls />
            <MiniMap 
              nodeColor={(node) => {
                switch (node.data.type) {
                  case 'trigger': return '#10b981'
                  case 'ai': return '#3b82f6'
                  case 'action': return '#f59e0b'
                  case 'data': return '#8b5cf6'
                  default: return '#6b7280'
                }
              }}
              className="bg-white"
            />
            <Background color="#e5e7eb" gap={16} />
          </ReactFlow>
        </div>
      </div>
    </div>
  )
}

export default WorkflowEditor