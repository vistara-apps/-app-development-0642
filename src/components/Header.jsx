import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Zap, User, LogOut } from 'lucide-react'

const Header = ({ user, setUser }) => {
  const location = useLocation()
  const isLanding = location.pathname === '/'

  const handleLogout = () => {
    setUser(null)
  }

  return (
    <header className={`w-full z-50 ${isLanding ? 'absolute top-0' : 'relative bg-surface shadow-card'}`}>
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className={`text-xl font-bold ${isLanding ? 'text-white' : 'text-text-primary'}`}>
              FlowForge AI
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {!isLanding && (
              <>
                <Link 
                  to="/dashboard" 
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  Dashboard
                </Link>
                <Link 
                  to="/editor" 
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  New Workflow
                </Link>
              </>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 bg-surface rounded-lg px-3 py-2">
                  <User className="w-4 h-4 text-text-secondary" />
                  <span className="text-sm text-text-primary">{user.email}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-text-secondary hover:text-text-primary transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setUser({ email: 'demo@flowforge.ai', name: 'Demo User' })}
                className={`px-4 py-2 rounded-md transition-colors ${
                  isLanding 
                    ? 'bg-white text-primary hover:bg-gray-100' 
                    : 'bg-primary text-white hover:bg-blue-600'
                }`}
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header