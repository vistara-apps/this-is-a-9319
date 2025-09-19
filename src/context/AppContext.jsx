import React, { createContext, useContext, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user] = useState({
    userId: 'demo-user',
    email: 'demo@scenescribe.ai',
    subscriptionTier: 'creator'
  })

  const [projects, setProjects] = useState([
    {
      projectId: 'demo-1',
      projectName: 'Adventure Quest',
      scriptText: 'A young explorer discovers a hidden treasure map...',
      selectedStyle: 'anime',
      characterDescriptions: { protagonist: 'Young explorer with backpack' },
      sceneDescriptions: { scene1: 'Ancient forest clearing' },
      createdAt: new Date().toISOString(),
      storyboardPanels: [],
      videoPrompts: [],
      generatedVideos: [],
      selectedScriptModel: 'google/gemini-2.0-flash-001'
    }
  ])

  const createProject = (projectData) => {
    const newProject = {
      projectId: uuidv4(),
      ...projectData,
      createdAt: new Date().toISOString(),
      storyboardPanels: [],
      videoPrompts: [],
      generatedVideos: [],
      selectedScriptModel: 'google/gemini-2.0-flash-001'
    }
    setProjects(prev => [...prev, newProject])
    return newProject
  }

  const updateProject = (projectId, updates) => {
    setProjects(prev => prev.map(project => 
      project.projectId === projectId 
        ? { ...project, ...updates, updatedAt: new Date().toISOString() }
        : project
    ))
  }

  const deleteProject = (projectId) => {
    setProjects(prev => prev.filter(project => project.projectId !== projectId))
  }

  return (
    <AppContext.Provider value={{
      user,
      projects,
      createProject,
      updateProject,
      deleteProject
    }}>
      {children}
    </AppContext.Provider>
  )
}