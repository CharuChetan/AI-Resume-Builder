import React from 'react';
import { sayHello } from '@/service/HelloWorldService';
import { Button } from '@/components/ui/button';

/**
 * Dashboard Component
 * Serves as the central hub for user resume management.
 */
const Dashboard = () => {
    
    const handleTest = () => {
        sayHello("Developer");
    };

    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold">My Dashboard</h1>
            <p className="mt-2 text-gray-600">Start creating or managing your AI-powered resumes.</p>
            
            {/* Integration Point for HelloWorldService */}
            <div className="mt-6">
                <Button onClick={handleTest}>Test Hello World</Button>
            </div>
        </div>
    );
};

export default Dashboard;
