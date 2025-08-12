import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function AssignmentInstructions() {
  const { jobId, evaluationId } = useParams();
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);

  const handleStart = () => {
    if (!agreed) {
      alert("Please agree to the terms before continuing.");
      return;
    }
    navigate(`/assignment/${jobId}/${evaluationId}/questions`);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-2xl bg-gray-50 p-8 rounded-xl shadow-xl border">
        <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          📘 Assignment Instructions
        </h1>

        <ul className="list-disc pl-5 space-y-3 text-gray-700">
          <li>This assessment consists of 1 or more coding assignments.</li>
          <li>Please complete the assignments within the given time frame.</li>
          <li>Read all instructions and expected formats carefully.</li>
          <li>
            Make sure to upload all required files or provide the correct GitHub
            links as instructed.
          </li>
          <li>
            Once you click <strong>"Start Assignment"</strong>, the timer begins.
          </li>
        </ul>

        <div className="mt-6 flex items-start gap-2">
          <input
            type="checkbox"
            checked={agreed}
            onChange={() => setAgreed(!agreed)}
            className="mt-1"
          />
          <label className="text-gray-600">
            I agree to the terms & instructions of the assignment.
          </label>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={handleStart}
            className={`px-6 py-3 rounded-lg text-white font-semibold ${
              agreed ? "bg-indigo-600 hover:bg-indigo-700" : "bg-gray-400 cursor-not-allowed"
            }`}
            disabled={!agreed}
          >
            🚀 Start Assignment
          </button>
        </div>
      </div>
    </div>
  );
}

export default AssignmentInstructions;
