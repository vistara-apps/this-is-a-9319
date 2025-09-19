import React from 'react'
import { Calendar, Palette, MoreVertical } from 'lucide-react'

const ProjectCard = ({ project, onEdit }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer group" onClick={onEdit}>
      {/* Project Preview */}
      <div className="w-full h-40 bg-gradient-to-br from-accent/20 to-primary/20 rounded-md mb-4 flex items-center justify-center">
        <div className="text-center">
          <Palette className="w-8 h-8 text-accent mx-auto mb-2" />
          <span className="text-sm text-text-secondary capitalize">{project.selectedStyle} Style</span>
        </div>
      </div>

      {/* Project Info */}
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold text-primary group-hover:text-accent transition-colors">
            {project.projectName}
          </h3>
          <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded">
            <MoreVertical className="w-4 h-4 text-text-secondary" />
          </button>
        </div>

        <p className="text-text-secondary text-sm line-clamp-2">
          {project.scriptText || 'No script generated yet'}
        </p>

        <div className="flex items-center justify-between text-sm text-text-secondary">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(project.createdAt)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <span>{project.storyboardPanels?.length || 0} panels</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard