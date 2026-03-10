import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { getHelloWorldMessage } from '@/service/HelloWorldService';
import { cn } from '@/lib/utils';

const HelloWorldDisplay = ({ className }) => {
  const [message, setMessage] = useState('');

  return (
    <div className={cn("p-4 border rounded-md shadow-sm bg-card", className)}>
      <Button 
        variant="outline" 
        onClick={() => setMessage(getHelloWorldMessage())}
      >
        Generate Hello World
      </Button>
      {message && (
        <p className="mt-2 text-lg font-semibold text-primary animate-in fade-in duration-500">
          {message}
        </p>
      )}
    </div>
  );
};

export default HelloWorldDisplay;
