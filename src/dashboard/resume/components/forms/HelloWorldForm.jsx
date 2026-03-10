import React, { useContext } from 'react';
import { Button } from "@/components/ui/button";
import GlobalApi from "@/service/GlobalApi";
import { ResumeInfoContext } from "@/context/ResumeInfoContext";

function HelloWorldForm() {
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);

  const handleInitialize = async () => {
    const result = await GlobalApi.helloWorld();
    
    // Update the global context with the result
    setResumeInfo({
      ...resumeInfo,
      summary: result.data // Updating summary for testing purposes
    });
  };

  return (
    <div className="p-5 shadow-lg border-t-primary border-t-4 mt-10 bg-white rounded-lg">
      <h2 className="font-bold text-lg">AI Integration Test</h2>
      <p>Use the button below to test the integration between the Service layer and Global Context.</p>
      <div className="mt-5">
        <Button onClick={handleInitialize}>
          Initialize AI
        </Button>
      </div>
    </div>
  );
}

export default HelloWorldForm;
