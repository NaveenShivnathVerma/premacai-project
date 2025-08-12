import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const handleNavigate = (type) => {
    const jobId = 'job123';
    
    // Use real evaluationId for each test type
    let evaluationId = '';

    if (type === 'assignment') {
      evaluationId = '687de85ddbd56d7cc2d62d07'; // ✅ Real assignment eval ID
    } else if (type === 'mcq') {
      evaluationId = '687de1dddbd56d7cc2d62c9e'; // ✅ Replace with actual MCQ eval ID
    } else if (type === 'coding') {
      evaluationId = 'your_coding_eval_id'; // ✅ Replace this when backend gives coding eval ID
    }

    navigate(`/${type}/${jobId}/${evaluationId}`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Welcome to PremacAI Assessment Platform</h2>
      <p className="text-gray-600">Choose a test type to start your assessment:</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-xl mt-6">
        <button
          onClick={() => handleNavigate('assignment')}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md transition-all"
        >
          Assignment Test
        </button>

        <button
          onClick={() => handleNavigate('coding')}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md transition-all"
        >
          Coding Test
        </button>

        <button
          onClick={() => handleNavigate('mcq')}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md transition-all"
        >
          MCQ Test
        </button>
      </div>
    </div>
  );
}

export default Home;
