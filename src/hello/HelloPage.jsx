import React from 'react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

/**
 * HelloPage Component
 * A simple "Hello World" demonstration page that integrates with the 
 * project's styling and UI components.
 */
function HelloPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4 text-center">
      <div className="bg-white p-10 rounded-xl shadow-md border border-gray-100">
        <h1 className="text-4xl font-extrabold text-primary mb-4 tracking-tight">
          Hello World
        </h1>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Welcome to the AI Resume Builder environment. This route has been successfully 
          registered and uses the project's design system.
        </p>
        <div className="flex gap-4 justify-center">
          <Button 
            variant="default"
            onClick={() => navigate('/')}
          >
            Return to Home
          </Button>
          <Button 
            variant="outline"
            onClick={() => navigate('/dashboard')}
          >
            Go to Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}

export default HelloPage
