import React, { useState, useEffect } from 'react'
import { ArrowLeft, Wand2, Image, Play, Download, Loader2, Video, Film } from 'lucide-react'
import { useApp } from '../context/AppContext'
import PromptInput from './PromptInput'
import StyleSelector from './StyleSelector'
import StoryboardPanel from './StoryboardPanel'
import VideoPromptEditor from './VideoPromptEditor'
import VideoGenerator from './VideoGenerator'
import ModelSelector from './ModelSelector'
import { 
  generateScript, 
  generateStoryboard, 
  generateVideoPrompts, 
  generateVideo,
  LLM_MODELS 
} from '../services/aiService'

const ProjectEditor = ({ project, onBack }) => {
  const { createProject, updateProject } = useApp()
  
  const [currentProject, setCurrentProject] = useState(project || {
    projectName: '',
    scriptText: '',
    selectedStyle: 'anime',
    characterDescriptions: {},
    sceneDescriptions: {},
    storyboardPanels: [],
    videoPrompts: [],
    generatedVideos: [],
    selectedScriptModel: 'google/gemini-2.0-flash-001'
  })
  
  const [isGeneratingScript, setIsGeneratingScript] = useState(false)
  const [isGeneratingStoryboard, setIsGeneratingStoryboard] = useState(false)
  const [isGeneratingVideoPrompts, setIsGeneratingVideoPrompts] = useState(false)
  const [isGeneratingVideos, setIsGeneratingVideos] = useState(false)
  const [scriptPrompt, setScriptPrompt] = useState('')
  const [activeTab, setActiveTab] = useState('script') // script, storyboard, video

  const handleGenerateScript = async () => {
    if (!scriptPrompt.trim()) return
    
    setIsGeneratingScript(true)
    try {
      const script = await generateScript(
        scriptPrompt, 
        currentProject.selectedStyle, 
        currentProject.selectedScriptModel
      )
      const updatedProject = { ...currentProject, scriptText: script }
      setCurrentProject(updatedProject)
      
      if (currentProject.projectId) {
        updateProject(currentProject.projectId, { scriptText: script })
      }
    } catch (error) {
      console.error('Failed to generate script:', error)
      alert('Failed to generate script. Please try again.')
    } finally {
      setIsGeneratingScript(false)
    }
  }

  const handleGenerateStoryboard = async () => {
    if (!currentProject.scriptText.trim()) return
    
    setIsGeneratingStoryboard(true)
    try {
      const panels = await generateStoryboard(
        currentProject.scriptText, 
        currentProject.selectedStyle,
        currentProject.characterDescriptions,
        currentProject.sceneDescriptions
      )
      
      const updatedProject = { ...currentProject, storyboardPanels: panels }
      setCurrentProject(updatedProject)
      
      if (currentProject.projectId) {
        updateProject(currentProject.projectId, { storyboardPanels: panels })
      }
    } catch (error) {
      console.error('Failed to generate storyboard:', error)
      alert('Failed to generate storyboard. Please try again.')
    } finally {
      setIsGeneratingStoryboard(false)
    }
  }

  const handleGenerateVideoPrompts = async (script, style, selectedModel) => {
    setIsGeneratingVideoPrompts(true)
    try {
      const prompts = await generateVideoPrompts(script, style, selectedModel)
      const updatedProject = { ...currentProject, videoPrompts: prompts }
      setCurrentProject(updatedProject)
      
      if (currentProject.projectId) {
        updateProject(currentProject.projectId, { videoPrompts: prompts })
      }
    } catch (error) {
      console.error('Failed to generate video prompts:', error)
      alert('Failed to generate video prompts. Please try again.')
    } finally {
      setIsGeneratingVideoPrompts(false)
    }
  }

  const handleVideoPromptsChange = (newPrompts) => {
    const updatedProject = { ...currentProject, videoPrompts: newPrompts }
    setCurrentProject(updatedProject)
    
    if (currentProject.projectId) {
      updateProject(currentProject.projectId, { videoPrompts: newPrompts })
    }
  }

  const handleGenerateVideo = async (videoPrompts, provider, options) => {
    setIsGeneratingVideos(true)
    try {
      const videos = await generateVideo(videoPrompts, provider, options)
      const updatedProject = { ...currentProject, generatedVideos: videos }
      setCurrentProject(updatedProject)
      
      if (currentProject.projectId) {
        updateProject(currentProject.projectId, { generatedVideos: videos })
      }
    } catch (error) {
      console.error('Failed to generate videos:', error)
      alert('Failed to generate videos. Please try again.')
    } finally {
      setIsGeneratingVideos(false)
    }
  }

  const handleSaveProject = () => {
    if (!currentProject.projectName.trim()) {
      alert('Please enter a project name')
      return
    }

    if (!currentProject.projectId) {
      const newProject = createProject(currentProject)
      setCurrentProject(newProject)
    } else {
      updateProject(currentProject.projectId, currentProject)
    }
    alert('Project saved successfully!')
  }

  const handleStyleChange = (style) => {
    const updatedProject = { ...currentProject, selectedStyle: style }
    setCurrentProject(updatedProject)
    
    if (currentProject.projectId) {
      updateProject(currentProject.projectId, { selectedStyle: style })
    }
  }

  return (
    <div className="py-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <input
              type="text"
              placeholder="Project Name"
              value={currentProject.projectName}
              onChange={(e) => setCurrentProject(prev => ({ ...prev, projectName: e.target.value }))}
              className="text-2xl font-semibold bg-transparent border-none outline-none text-primary placeholder-text-secondary"
            />
            <p className="text-text-secondary text-sm">
              {currentProject.projectId ? 'Editing project' : 'New project'}
            </p>
          </div>
        </div>
        <button onClick={handleSaveProject} className="btn-primary self-start sm:self-auto">
          Save Project
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {[
            { id: 'script', label: 'Script', icon: Wand2 },
            { id: 'storyboard', label: 'Storyboard', icon: Image },
            { id: 'video', label: 'Video Generation', icon: Video }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors
                ${activeTab === tab.id
                  ? 'border-accent text-accent'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Script Tab */}
          {activeTab === 'script' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-xl font-semibold text-primary mb-4 flex items-center space-x-2">
                  <Wand2 className="w-5 h-5" />
                  <span>Script Generation</span>
                </h3>
                
                {/* Model Selection */}
                <div className="mb-6">
                  <ModelSelector
                    models={LLM_MODELS.SCRIPT_GENERATION}
                    selectedModel={currentProject.selectedScriptModel}
                    onModelChange={(model) => setCurrentProject(prev => ({ ...prev, selectedScriptModel: model }))}
                    title="AI Model for Script Generation"
                    description="Choose the AI model to generate your script"
                  />
                </div>
                
                <PromptInput
                  value={scriptPrompt}
                  onChange={setScriptPrompt}
                  placeholder="Describe your video idea... (e.g., 'A young hero discovers magical powers')"
                  onGenerate={handleGenerateScript}
                  isGenerating={isGeneratingScript}
                  buttonText="Generate Script"
                />

                {currentProject.scriptText && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-md">
                    <h4 className="font-semibold text-primary mb-2">Generated Script:</h4>
                    <textarea
                      value={currentProject.scriptText}
                      onChange={(e) => setCurrentProject(prev => ({ ...prev, scriptText: e.target.value }))}
                      className="w-full h-40 p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
                      placeholder="Your script will appear here..."
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Storyboard Tab */}
          {activeTab === 'storyboard' && (
            <div className="card">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <h3 className="text-xl font-semibold text-primary flex items-center space-x-2 mb-2 sm:mb-0">
                  <Image className="w-5 h-5" />
                  <span>Storyboard</span>
                </h3>
                <button
                  onClick={handleGenerateStoryboard}
                  disabled={!currentProject.scriptText.trim() || isGeneratingStoryboard}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center space-x-2 self-start sm:self-auto"
                >
                  {isGeneratingStoryboard ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Image className="w-4 h-4" />
                  )}
                  <span>{isGeneratingStoryboard ? 'Generating...' : 'Generate Storyboard'}</span>
                </button>
              </div>

              {currentProject.storyboardPanels?.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentProject.storyboardPanels.map((panel, index) => (
                    <StoryboardPanel
                      key={index}
                      panel={panel}
                      index={index}
                      style={currentProject.selectedStyle}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-text-secondary">
                  <Image className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>Generate a script first, then create your storyboard</p>
                </div>
              )}
            </div>
          )}

          {/* Video Generation Tab */}
          {activeTab === 'video' && (
            <div className="space-y-6">
              <VideoPromptEditor
                script={currentProject.scriptText}
                style={currentProject.selectedStyle}
                videoPrompts={currentProject.videoPrompts}
                onVideoPromptsChange={handleVideoPromptsChange}
                onGeneratePrompts={handleGenerateVideoPrompts}
                isGeneratingPrompts={isGeneratingVideoPrompts}
              />
              
              <VideoGenerator
                videoPrompts={currentProject.videoPrompts}
                onGenerateVideo={handleGenerateVideo}
                isGenerating={isGeneratingVideos}
                generatedVideos={currentProject.generatedVideos}
              />
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <StyleSelector
            selectedStyle={currentProject.selectedStyle}
            onStyleChange={handleStyleChange}
          />

          {/* Character & Scene Settings */}
          <div className="card">
            <h3 className="text-lg font-semibold text-primary mb-4">Character & Scene</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Main Character
                </label>
                <input
                  type="text"
                  placeholder="Describe main character..."
                  value={currentProject.characterDescriptions?.protagonist || ''}
                  onChange={(e) => setCurrentProject(prev => ({
                    ...prev,
                    characterDescriptions: {
                      ...prev.characterDescriptions,
                      protagonist: e.target.value
                    }
                  }))}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Setting/Scene
                </label>
                <input
                  type="text"
                  placeholder="Describe setting..."
                  value={currentProject.sceneDescriptions?.scene1 || ''}
                  onChange={(e) => setCurrentProject(prev => ({
                    ...prev,
                    sceneDescriptions: {
                      ...prev.sceneDescriptions,
                      scene1: e.target.value
                    }
                  }))}
                  className="input-field"
                />
              </div>
            </div>
          </div>

          {/* Project Stats */}
          <div className="card">
            <h3 className="text-lg font-semibold text-primary mb-4">Project Status</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Script:</span>
                <span className={currentProject.scriptText ? 'text-green-600' : 'text-gray-400'}>
                  {currentProject.scriptText ? '✓ Complete' : 'Pending'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Storyboard:</span>
                <span className={currentProject.storyboardPanels?.length ? 'text-green-600' : 'text-gray-400'}>
                  {currentProject.storyboardPanels?.length ? `✓ ${currentProject.storyboardPanels.length} panels` : 'Pending'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Video Prompts:</span>
                <span className={currentProject.videoPrompts?.length ? 'text-green-600' : 'text-gray-400'}>
                  {currentProject.videoPrompts?.length ? `✓ ${currentProject.videoPrompts.length} scenes` : 'Pending'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Videos:</span>
                <span className={currentProject.generatedVideos?.length ? 'text-green-600' : 'text-gray-400'}>
                  {currentProject.generatedVideos?.length ? `✓ ${currentProject.generatedVideos.length} generated` : 'Pending'}
                </span>
              </div>
            </div>
          </div>

          {/* Export Options */}
          <div className="card">
            <h3 className="text-lg font-semibold text-primary mb-4">Export Options</h3>
            <div className="space-y-3">
              <button 
                disabled={!currentProject.scriptText}
                className="w-full btn-secondary justify-center inline-flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" />
                <span>Download Script</span>
              </button>
              <button 
                disabled={!currentProject.storyboardPanels?.length}
                className="w-full btn-secondary justify-center inline-flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" />
                <span>Download Storyboard</span>
              </button>
              <button 
                disabled={!currentProject.generatedVideos?.length}
                className="w-full btn-primary justify-center inline-flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Film className="w-4 h-4" />
                <span>Download Videos</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectEditor