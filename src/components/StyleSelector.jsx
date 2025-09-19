import React from 'react'
import { Check } from 'lucide-react'

const styles = [
  { id: 'anime', name: 'Anime', description: 'Japanese animation style' },
  { id: 'pixar', name: 'Pixar', description: '3D animated movie style' },
  { id: 'cinematic', name: 'Cinematic', description: 'Realistic movie style' },
  { id: 'watercolor', name: 'Watercolor', description: 'Artistic painting style' },
  { id: 'comic', name: 'Comic', description: 'Comic book illustration' },
  { id: 'sketch', name: 'Sketch', description: 'Hand-drawn style' },
  { id: 'digital', name: 'Digital Art', description: 'Modern digital painting' },
  { id: 'vintage', name: 'Vintage', description: 'Retro poster style' }
]

const StyleSelector = ({ selectedStyle, onStyleChange }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-primary mb-4">Art Style</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {styles.map((style) => (
          <button
            key={style.id}
            onClick={() => onStyleChange(style.id)}
            className={`p-4 rounded-md border-2 transition-colors text-left relative ${
              selectedStyle === style.id
                ? 'border-accent bg-accent/5'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            {selectedStyle === style.id && (
              <div className="absolute top-2 right-2">
                <div className="w-5 h-5 bg-accent rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              </div>
            )}
            <div className="pr-8">
              <h4 className="font-semibold text-primary text-sm">{style.name}</h4>
              <p className="text-text-secondary text-xs mt-1">{style.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default StyleSelector