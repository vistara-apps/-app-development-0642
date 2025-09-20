import React, { memo } from 'react'
import { Handle, Position } from 'reactflow'
import { 
  Play, 
  Brain, 
  Database, 
  Send, 
  MessageSquare, 
  FileText, 
  Filter,
  Webhook,
  Clock,
  Mail,
  Calendar,
  Repeat
} from 'lucide-react'

const iconMap = {
  Play,
  Brain,
  Database,
  Send,
  MessageSquare,
  FileText,
  Filter,
  Webhook,
  Clock,
  Mail,
  Calendar,
  Repeat
}

const CustomNode = ({ data, isConnectable }) => {
  const IconComponent = iconMap[data.icon] || Play

  const getNodeColor = (type) => {
    switch (type) {
      case 'trigger': return 'border-green-400 bg-green-50'
      case 'ai': return 'border-blue-400 bg-blue-50'
      case 'data': return 'border-purple-400 bg-purple-50'
      case 'action': return 'border-yellow-400 bg-yellow-50'
      case 'logic': return 'border-gray-400 bg-gray-50'
      default: return 'border-gray-400 bg-gray-50'
    }
  }

  const getIconColor = (type) => {
    switch (type) {
      case 'trigger': return 'text-green-600'
      case 'ai': return 'text-blue-600'
      case 'data': return 'text-purple-600'
      case 'action': return 'text-yellow-600'
      case 'logic': return 'text-gray-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className={`px-4 py-3 shadow-md rounded-lg border-2 bg-white min-w-[180px] ${getNodeColor(data.type)}`}>
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        className="!w-3 !h-3"
      />
      
      <div className="flex items-center space-x-3">
        <div className={`p-2 rounded-lg bg-white ${getIconColor(data.type)}`}>
          <IconComponent className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm text-text-primary truncate">
            {data.label}
          </div>
          {data.description && (
            <div className="text-xs text-text-secondary mt-1 leading-tight">
              {data.description}
            </div>
          )}
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={isConnectable}
        className="!w-3 !h-3"
      />
    </div>
  )
}

export default memo(CustomNode)