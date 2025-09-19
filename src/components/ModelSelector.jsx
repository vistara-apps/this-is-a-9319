import React from 'react'
import { Brain, Zap, Crown, Eye, DollarSign } from 'lucide-react'

const ModelSelector = ({ 
  models, 
  selectedModel, 
  onModelChange, 
  title = "Select AI Model",
  description = "Choose the AI model for generation"
}) => {
  const getModelIcon = (modelKey) => {
    if (modelKey.includes('gpt-4o')) return <Crown className="w-4 h-4 text-yellow-500" />
    if (modelKey.includes('claude')) return <Brain className="w-4 h-4 text-purple-500" />
    if (modelKey.includes('gemini')) return <Zap className="w-4 h-4 text-blue-500" />
    if (modelKey.includes('vision')) return <Eye className="w-4 h-4 text-green-500" />
    if (modelKey.includes('deepseek')) return <DollarSign className="w-4 h-4 text-emerald-500" />
    return <Brain className="w-4 h-4 text-gray-500" />
  }

  const getModelBadge = (modelKey) => {
    if (modelKey.includes('gpt-4o')) return { text: 'Premium', color: 'bg-yellow-100 text-yellow-800' }
    if (modelKey.includes('claude')) return { text: 'Creative', color: 'bg-purple-100 text-purple-800' }
    if (modelKey.includes('gemini')) return { text: 'Fast', color: 'bg-blue-100 text-blue-800' }
    if (modelKey.includes('vision')) return { text: 'Visual', color: 'bg-green-100 text-green-800' }
    if (modelKey.includes('deepseek')) return { text: 'Budget', color: 'bg-emerald-100 text-emerald-800' }
    return { text: 'Standard', color: 'bg-gray-100 text-gray-800' }
  }

  return (
    <div className="space-y-3">
      <div>
        <h4 className="font-semibold text-primary mb-1">{title}</h4>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
      
      <div className="grid grid-cols-1 gap-2">
        {Object.entries(models).map(([modelKey, modelName]) => {
          const badge = getModelBadge(modelKey)
          const isSelected = selectedModel === modelKey
          
          return (
            <label
              key={modelKey}
              className={`
                flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all duration-200
                ${isSelected 
                  ? 'border-accent bg-accent/5 ring-2 ring-accent/20' 
                  : 'border-gray-200 hover:border-accent/50 hover:bg-gray-50'
                }
              `}
            >
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="model"
                  value={modelKey}
                  checked={isSelected}
                  onChange={() => onModelChange(modelKey)}
                  className="sr-only"
                />
                {getModelIcon(modelKey)}
                <div>
                  <div className="font-medium text-sm text-gray-900">
                    {modelName.split(' (')[0]}
                  </div>
                  {modelName.includes('(') && (
                    <div className="text-xs text-gray-500">
                      {modelName.split('(')[1]?.replace(')', '')}
                    </div>
                  )}
                </div>
              </div>
              
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${badge.color}`}>
                {badge.text}
              </span>
            </label>
          )
        })}
      </div>
    </div>
  )
}

export default ModelSelector