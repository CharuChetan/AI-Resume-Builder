import React from 'react';
import AddResume from './components/AddResume';
import HelloWorldDisplay from '@/components/custom/HelloWorldDisplay';

function Dashboard() {
  return (
    <div className='p-10 md:px-20 lg:px-32'>
      <h2 className='font-bold text-3xl'>My Resume</h2>
      <p>Start creating AI resume to your next job role</p>
      
      {/* Integration of HelloWorldDisplay for testing */}
      <div className="my-6">
        <HelloWorldDisplay />
      </div>

      <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mt-10'>
        <AddResume />
        {/* Existing ResumeCardItems would follow here */}
      </div>
    </div>
  );
}

export default Dashboard;
