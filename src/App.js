import React, { useState } from 'react';
import './App.css';
import TestPlanForm from './components/TestPlanForm';
import TestPlanOutput from './components/TestPlanOutput';

function App() {
  const [testPlan, setTestPlan] = useState(null);
  const [showOutput, setShowOutput] = useState(false);

  const handleGeneratePlan = (formData) => {
    setTestPlan(formData);
    setShowOutput(true);
  };

  const handleReset = () => {
    setTestPlan(null);
    setShowOutput(false);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🧪 RICEPOT Test Plan Generator</h1>
        <p>Professional QA Test Planning with Zero Hallucinations</p>
      </header>

      <main className="app-main">
        {!showOutput ? (
          <TestPlanForm onGenerate={handleGeneratePlan} />
        ) : (
          <>
            <TestPlanOutput testPlan={testPlan} />
            <div className="action-buttons">
              <button onClick={handleReset} className="btn btn-secondary">
                Generate New Plan
              </button>
            </div>
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>© 2026 RICEPOT QA Framework | Powered by React</p>
      </footer>
    </div>
  );
}

export default App;
