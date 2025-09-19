import React, { useState } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import ProjectEditor from './components/ProjectEditor'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <AppContent />
        </main>
      </div>
    </AppProvider>
  )
}

function AppContent() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [currentProject, setCurrentProject] = useState(null)

  const handleCreateProject = () => {
    setCurrentView('editor')
    setCurrentProject(null)
  }

  const handleEditProject = (project) => {
    setCurrentView('editor')
    setCurrentProject(project)
  }

  const handleBackToDashboard = () => {
    setCurrentView('dashboard')
    setCurrentProject(null)
  }

  return (
    <>
      {currentView === 'dashboard' && (
        <Dashboard 
          onCreateProject={handleCreateProject}
          onEditProject={handleEditProject}
        />
      )}
      {currentView === 'editor' && (
        <ProjectEditor 
          project={currentProject}
          onBack={handleBackToDashboard}
        />
      )}
    </>
  )
}

export default App