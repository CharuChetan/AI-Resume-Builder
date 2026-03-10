import React from 'react';
import { getHelloWorld } from '@/pageServices/helloService';

/**
 * HelloWorldDisplay component
 * Renders a standardized greeting using the helloService.
 */
const HelloWorldDisplay = () => {
  return (
    <div className="p-4 border border-gray-200 rounded-lg shadow-sm bg-white mb-6">
      <h2 className="text-xl font-bold text-gray-800">{getHelloWorld()}</h2>
    </div>
  );
};

export default HelloWorldDisplay;
