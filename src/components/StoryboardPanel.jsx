import React from 'react'
import { RefreshCw, Download } from 'lucide-react'

const StoryboardPanel = ({ panel, index, style }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Panel Image */}
      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative">
        {panel.generatedImageUrl ? (
          <img 
            src={panel.generatedImageUrl} 
            alt={`Storyboard panel ${index + 1}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl font-bold text-accent">{index + 1}</span>
              </div>
              <p className="text-text-secondary text-sm">Generating...</p>
            </div>
          </div>
        )}
        
        {/* Panel Actions */}
        <div className="absolute top-2 right-2 opacity-0 hover:opacity-100 transition-opacity">
          <div className="flex space-x-1">
            <button className="p-1 bg-white/90 rounded hover:bg-white transition-colors">
              <RefreshCw className="w-4 h-4 text-gray-600" />
            </button>
            <button className="p-1 bg-white/90 rounded hover:bg-white transition-colors">
              <Download className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Panel Info */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-primary">Panel {index + 1}</span>
          <span className="text-xs text-text-secondary capitalize">{style}</span>
        </div>
        <p className="text-sm text-text-secondary line-clamp-2">
          {panel.promptText || `Storyboard panel ${index + 1} based on the script`}
        </p>
      </div>
    </div>
  )
}

export default StoryboardPanel