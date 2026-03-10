import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ResumeInfoContext } from '@/context/ResumeInfoContext';
import HelloWorldForm from '../components/forms/HelloWorldForm';
// ... other imports

const EditResume = () => {
  const { resumeId } = useParams();
  const [resumeInfo, setResumeInfo] = useState({});

  useEffect(() => {
    // Existing logic to fetch resume data...
  }, []);

  return (
    <ResumeInfoContext.Provider value={{ resumeInfo, setResumeInfo }}>
      <div className="grid grid-cols-1 md:grid-cols-2 p-10 gap-10">
        {/* Form Section */}
        <div className="shadow-lg p-10">
          <HelloWorldForm />
          {/* Other forms */}
        </div>

        {/* Preview Section */}
        <div className="shadow-lg p-10">
          {/* Resume Preview components will react to state changes */}
        </div>
      </div>
    </ResumeInfoContext.Provider>
  );
};

export default EditResume;
