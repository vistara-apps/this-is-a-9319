import React, { useState } from 'react'
import { Play, Download, Loader2, Video, Clock, AlertCircle, CheckCircle, Wand2 } from 'lucide-react'
import { VIDEO_PROVIDERS } from '../services/aiService'
import ModelSelector from './ModelSelector'

const VideoGenerator = ({ 
  videoPrompts, 
  onGenerateVideo, 
  isGenerating = false,
  generatedVideos = []
}) => {
  const [selectedProvider, setSelectedProvider] = useState('fal-ai/luma-dream-machine')
  const [videoOptions, setVideoOptions] = useState({
    aspect_ratio: '16:9',
    loop: false,
    fps: 24,
    motion_strength: 127
  })

  const handleGenerateVideo = () => {
    if (videoPrompts && videoPrompts.length > 0) {
      onGenerateVideo(videoPrompts, selectedProvider, videoOptions)
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-red-500" />
      case 'demo':
        return <Video className="w-4 h-4 text-blue-500" />
      default:
        return <Loader2 className="w-4 h-4 text-gray-500 animate-spin" />
    }
  }

  const formatDuration = (seconds) => {
    return `${seconds}s`
  }

  // Flatten all provider models into a single object for the selector
  const allProviders = Object.entries(VIDEO_PROVIDERS).reduce((acc, [providerName, models]) => {
    return { ...acc, ...models }
  }, {})

  return (
    <div className="card">
      <h3 className="text-xl font-semibold text-primary mb-4 flex items-center space-x-2">
        <Video className="w-5 h-5" />
        <span>Video Generation</span>
      </h3>

      {/* Provider Selection */}
      <div className="mb-6">
        <ModelSelector
          models={allProviders}
          selectedModel={selectedProvider}
          onModelChange={setSelectedProvider}
          title="Video Generation Provider"
          description="Choose the AI model for video generation"
        />
      </div>

      {/* Video Options */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-primary mb-3">Video Settings</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Aspect Ratio
            </label>
            <select
              value={videoOptions.aspect_ratio}
              onChange={(e) => setVideoOptions(prev => ({ ...prev, aspect_ratio: e.target.value }))}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
            >
              <option value="16:9">16:9 (Landscape)</option>
              <option value="9:16">9:16 (Portrait)</option>
              <option value="1:1">1:1 (Square)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Frame Rate
            </label>
            <select
              value={videoOptions.fps}
              onChange={(e) => setVideoOptions(prev => ({ ...prev, fps: parseInt(e.target.value) }))}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
            >
              <option value={8}>8 FPS (Slow)</option>
              <option value={12}>12 FPS (Standard)</option>
              <option value={24}>24 FPS (Smooth)</option>
              <option value={30}>30 FPS (High Quality)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Motion Strength
            </label>
            <input
              type="range"
              min="50"
              max="200"
              value={videoOptions.motion_strength}
              onChange={(e) => setVideoOptions(prev => ({ ...prev, motion_strength: parseInt(e.target.value) }))}
              className="w-full"
            />
            <div className="text-xs text-gray-500 mt-1">
              {videoOptions.motion_strength < 100 ? 'Subtle' : 
               videoOptions.motion_strength < 150 ? 'Moderate' : 'Dynamic'}
            </div>
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="loop"
              checked={videoOptions.loop}
              onChange={(e) => setVideoOptions(prev => ({ ...prev, loop: e.target.checked }))}
              className="mr-2"
            />
            <label htmlFor="loop" className="text-sm font-medium text-gray-700">
              Loop Video
            </label>
          </div>
        </div>
      </div>

      {/* Video Prompts Preview */}
      {videoPrompts && videoPrompts.length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold text-primary mb-3">Video Scenes ({videoPrompts.length})</h4>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {videoPrompts.map((prompt, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
                <div className="flex-1">
                  <div className="text-sm font-medium">Scene {prompt.scene || index + 1}</div>
                  <div className="text-xs text-gray-600 truncate">{prompt.prompt}</div>
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>{formatDuration(prompt.duration || 5)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Generate Button */}
      <div className="mb-6">
        <button
          onClick={handleGenerateVideo}
          disabled={isGenerating || !videoPrompts || videoPrompts.length === 0}
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-accent text-white rounded-lg font-semibold hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Generating Videos...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              <span>Generate Videos</span>
            </>
          )}
        </button>
      </div>

      {/* Generated Videos */}
      {generatedVideos.length > 0 && (
        <div>
          <h4 className="font-semibold text-primary mb-3">Generated Videos</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generatedVideos.map((video, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(video.status)}
                      <span className="font-medium text-sm">Scene {video.scene || index + 1}</span>
                    </div>
                    {video.duration && (
                      <div className="flex items-center space-x-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{formatDuration(video.duration)}</span>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-xs text-gray-600 mb-3 line-clamp-2">{video.prompt}</p>
                  
                  {video.videoUrl ? (
                    <div className="space-y-2">
                      <video
                        src={video.videoUrl}
                        controls
                        className="w-full rounded"
                        poster={video.thumbnailUrl}
                      />
                      <div className="flex space-x-2">
                        <button className="flex-1 flex items-center justify-center space-x-1 px-2 py-1 bg-primary text-white text-xs rounded hover:bg-primary/90">
                          <Play className="w-3 h-3" />
                          <span>Play</span>
                        </button>
                        <button className="flex-1 flex items-center justify-center space-x-1 px-2 py-1 border border-gray-300 text-xs rounded hover:bg-gray-50">
                          <Download className="w-3 h-3" />
                          <span>Download</span>
                        </button>
                      </div>
                    </div>
                  ) : video.status === 'demo' ? (
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded text-xs text-blue-800">
                      {video.demoNote}
                    </div>
                  ) : video.status === 'failed' ? (
                    <div className="p-3 bg-red-50 border border-red-200 rounded text-xs text-red-800">
                      Failed: {video.error || 'Unknown error'}
                    </div>
                  ) : (
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded text-xs text-gray-600">
                      Processing...
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default VideoGenerator