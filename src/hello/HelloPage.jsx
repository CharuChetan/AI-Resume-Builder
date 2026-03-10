import React from 'react';
import { Button } from '@/components/ui/button';

/**
 * HelloPage Component
 * A simple demonstration page to verify routing and shadcn/ui integration.
 */
const HelloPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="p-10 bg-white rounded-lg shadow-md text-center max-w-md w-full">
        <h1 className="text-4xl font-bold text-primary mb-4">Hello World</h1>
        <p className="text-gray-600 mb-6 text-lg">
          Welcome to the AI Resume Builder. This is a new functional route created to demonstrate architecture expansion.
        </p>
        <Button 
          variant="default"
          onClick={() => window.history.back()}
          className="w-full md:w-auto"
        >
          Go Back
        </Button>
      </div>
    </div>
  );
};

export default HelloPage;
