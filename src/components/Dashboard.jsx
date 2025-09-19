import React from 'react'
import { Plus, Calendar, Palette, Film, Crown } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ProjectCard from './ProjectCard'
import PricingTier from './PricingTier'

const Dashboard = ({ onCreateProject, onEditProject }) => {
  const { user, projects } = useApp()

  return (
    <div className="py-8 space-y-8 animate-fade-in">
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-primary mb-4">
          How to turn your ideas into <span className="text-accent">animated stories</span>
        </h1>
        <p className="text-lg md:text-xl text-text-secondary mb-8 leading-relaxed">
          Get your story ideas to flow with thoughtful storyboarding and scriptwriting.
          Transform conversations into powerful narratives with AI assistance.
        </p>
        <button 
          onClick={onCreateProject}
          className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Start New Project</span>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        <div className="card text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Film className="w-6 h-6 text-accent" />
          </div>
          <h3 className="text-xl font-semibold mb-1">15</h3>
          <p className="text-text-secondary text-sm">Generations Left</p>
        </div>
        <div className="card text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Palette className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-1">8</h3>
          <p className="text-text-secondary text-sm">Style Options</p>
        </div>
        <div className="card text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Crown className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold mb-1">Creator</h3>
          <p className="text-text-secondary text-sm">Current Plan</p>
        </div>
      </div>

      {/* Recent Projects */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h2 className="text-2xl font-semibold text-primary mb-2 sm:mb-0">Recent Projects</h2>
          <button 
            onClick={onCreateProject}
            className="btn-secondary inline-flex items-center space-x-2 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>New Project</span>
          </button>
        </div>

        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard 
                key={project.projectId} 
                project={project} 
                onEdit={() => onEditProject(project)}
              />
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <Film className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-secondary mb-2">No projects yet</h3>
            <p className="text-text-secondary mb-6">Create your first project to get started with AI-powered storyboarding.</p>
            <button onClick={onCreateProject} className="btn-primary">
              Create First Project
            </button>
          </div>
        )}
      </div>

      {/* Pricing Section */}
      <div className="pt-8 border-t border-gray-200">
        <h2 className="text-2xl font-semibold text-primary text-center mb-6">Choose Your Plan</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <PricingTier 
            tier="free"
            name="Free"
            price="$0"
            features={["5 generations/month", "Basic styles", "Standard support"]}
            isCurrentPlan={user.subscriptionTier === 'free'}
          />
          <PricingTier 
            tier="creator"
            name="Creator"
            price="$15"
            features={["20 generations/month", "Advanced styles", "Priority support", "HD downloads"]}
            isCurrentPlan={user.subscriptionTier === 'creator'}
            isPopular
          />
          <PricingTier 
            tier="pro"
            name="Pro"
            price="$30"
            features={["Unlimited generations", "All styles", "Commercial license", "API access"]}
            isCurrentPlan={user.subscriptionTier === 'pro'}
          />
        </div>
      </div>
    </div>
  )
}

export default Dashboard