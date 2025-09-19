import React, { useState } from 'react'
import { Film, Crown, User, Menu, X } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-surface shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Film className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-primary">SceneScribe AI</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-text-secondary hover:text-primary transition-colors">Dashboard</a>
            <a href="#" className="text-text-secondary hover:text-primary transition-colors">Templates</a>
            <a href="#" className="text-text-secondary hover:text-primary transition-colors">Pricing</a>
          </nav>

          {/* User Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <Crown className="w-4 h-4 text-accent" />
              <span className="text-text-secondary">Creator Plan</span>
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors">
              <User className="w-4 h-4" />
              <span className="text-sm">Profile</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-3">
              <a href="#" className="text-text-secondary hover:text-primary transition-colors py-2">Dashboard</a>
              <a href="#" className="text-text-secondary hover:text-primary transition-colors py-2">Templates</a>
              <a href="#" className="text-text-secondary hover:text-primary transition-colors py-2">Pricing</a>
              <div className="pt-3 border-t border-gray-200">
                <div className="flex items-center space-x-2 py-2">
                  <Crown className="w-4 h-4 text-accent" />
                  <span className="text-sm text-text-secondary">Creator Plan</span>
                </div>
                <button className="flex items-center space-x-2 w-full px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors mt-2">
                  <User className="w-4 h-4" />
                  <span className="text-sm">Profile</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header