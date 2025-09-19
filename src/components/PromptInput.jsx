import React from 'react'
import { Wand2, Loader2 } from 'lucide-react'

const PromptInput = ({ 
  value, 
  onChange, 
  placeholder, 
  onGenerate, 
  isGenerating, 
  buttonText = "Generate" 
}) => {
  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim() && !isGenerating) {
      onGenerate()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-24 p-4 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
        disabled={isGenerating}
      />
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
        <div className="text-sm text-text-secondary">
          <span className="font-medium">Tip:</span> Be specific about characters, setting, and mood for better results
        </div>
        <button
          type="submit"
          disabled={!value.trim() || isGenerating}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center space-x-2 self-start sm:self-auto"
        >
          {isGenerating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Wand2 className="w-4 h-4" />
          )}
          <span>{isGenerating ? 'Generating...' : buttonText}</span>
        </button>
      </div>
    </form>
  )
}

export default PromptInput