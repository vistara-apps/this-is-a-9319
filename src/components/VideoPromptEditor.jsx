import React, { useState } from 'react'
import { Edit3, Plus, Trash2, Clock, Wand2, Loader2, Eye } from 'lucide-react'
import { LLM_MODELS } from '../services/aiService'
import ModelSelector from './ModelSelector'

const VideoPromptEditor = ({ 
  script,
  style,
  videoPrompts = [],
  onVideoPromptsChange,
  onGeneratePrompts,
  isGeneratingPrompts = false
}) => {
  const [selectedModel, setSelectedModel] = useState('openai/gpt-4o')
  const [editingIndex, setEditingIndex] = useState(null)
  const [editingPrompt, setEditingPrompt] = useState('')
  const [editingDuration, setEditingDuration] = useState(5)

  const handleAddPrompt = () => {
    const newPrompt = {
      scene: videoPrompts.length + 1,
      prompt: '',
      duration: 5
    }
    onVideoPromptsChange([...videoPrompts, newPrompt])
    setEditingIndex(videoPrompts.length)
    setEditingPrompt('')
    setEditingDuration(5)
  }

  const handleEditPrompt = (index) => {
    setEditingIndex(index)
    setEditingPrompt(videoPrompts[index].prompt)
    setEditingDuration(videoPrompts[index].duration)
  }

  const handleSaveEdit = () => {
    if (editingIndex !== null) {
      const updatedPrompts = [...videoPrompts]
      updatedPrompts[editingIndex] = {
        ...updatedPrompts[editingIndex],
        prompt: editingPrompt,
        duration: editingDuration
      }
      onVideoPromptsChange(updatedPrompts)
      setEditingIndex(null)
      setEditingPrompt('')
      setEditingDuration(5)
    }
  }

  const handleCancelEdit = () => {
    setEditingIndex(null)
    setEditingPrompt('')
    setEditingDuration(5)
  }

  const handleDeletePrompt = (index) => {
    const updatedPrompts = videoPrompts.filter((_, i) => i !== index)
    // Renumber scenes
    const renumberedPrompts = updatedPrompts.map((prompt, i) => ({
      ...prompt,
      scene: i + 1
    }))
    onVideoPromptsChange(renumberedPrompts)
  }

  const handleGeneratePrompts = () => {
    if (script && onGeneratePrompts) {
      onGeneratePrompts(script, style, selectedModel)
    }
  }

  const getTotalDuration = () => {
    return videoPrompts.reduce((total, prompt) => total + (prompt.duration || 5), 0)
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-primary flex items-center space-x-2">
          <Edit3 className="w-5 h-5" />
          <span>Video Scene Prompts</span>
        </h3>
        <div className="flex items-center space-x-1 text-sm text-gray-600">
          <Clock className="w-4 h-4" />
          <span>{getTotalDuration()}s total</span>
        </div>
      </div>

      {/* Auto-generate section */}
      {script && (
        <div className="mb-6 p-4 bg-gradient-to-r from-accent/5 to-primary/5 rounded-lg border border-accent/20">
          <div className="mb-4">
            <ModelSelector
              models={LLM_MODELS.VIDEO_PROMPTS}
              selectedModel={selectedModel}
              onModelChange={setSelectedModel}
              title="AI Model for Prompt Generation"
              description="Choose the model to convert your script into video prompts"
            />
          </div>
          
          <button
            onClick={handleGeneratePrompts}
            disabled={isGeneratingPrompts || !script}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-accent text-white rounded-lg font-semibold hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isGeneratingPrompts ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating Prompts...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>Auto-Generate Video Prompts</span>
              </>
            )}
          </button>
          
          <p className="text-xs text-gray-600 mt-2 text-center">
            This will analyze your script and create optimized video generation prompts
          </p>
        </div>
      )}

      {/* Manual prompt editing */}
      <div className="space-y-4">
        {videoPrompts.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Eye className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>No video prompts yet</p>
            <p className="text-sm">Generate prompts automatically or add them manually</p>
          </div>
        ) : (
          videoPrompts.map((prompt, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-primary text-white text-xs font-medium rounded">
                    Scene {prompt.scene}
                  </span>
                  <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>{prompt.duration || 5}s</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => handleEditPrompt(index)}
                    className="p-1 text-gray-400 hover:text-primary transition-colors"
                    title="Edit prompt"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeletePrompt(index)}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                    title="Delete prompt"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {editingIndex === index ? (
                <div className="space-y-3">
                  <textarea
                    value={editingPrompt}
                    onChange={(e) => setEditingPrompt(e.target.value)}
                    placeholder="Describe the visual scene in detail..."
                    className="w-full h-24 p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
                  />
                  
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <label className="text-sm font-medium text-gray-700">Duration:</label>
                      <input
                        type="number"
                        min="1"
                        max="30"
                        value={editingDuration}
                        onChange={(e) => setEditingDuration(parseInt(e.target.value) || 5)}
                        className="w-16 p-1 border border-gray-300 rounded text-center focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
                      />
                      <span className="text-sm text-gray-500">seconds</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={handleSaveEdit}
                      className="px-3 py-1 bg-accent text-white text-sm rounded hover:bg-accent/90"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="px-3 py-1 border border-gray-300 text-sm rounded hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-gray-700 text-sm leading-relaxed">
                  {prompt.prompt || <span className="text-gray-400 italic">No prompt text</span>}
                </p>
              )}
            </div>
          ))
        )}

        {/* Add new prompt button */}
        <button
          onClick={handleAddPrompt}
          className="w-full flex items-center justify-center space-x-2 p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-accent hover:text-accent transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Scene</span>
        </button>
      </div>
    </div>
  )
}

export default VideoPromptEditor