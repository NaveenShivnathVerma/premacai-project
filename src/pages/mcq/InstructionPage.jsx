// File: src/pages/mcq/InstructionPage.jsx
import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function InstructionPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [agreed, setAgreed] = useState(false);

  const jobId = searchParams.get("jobId");
  const evaluationId = searchParams.get("evaluationId");

  const handleStart = () => {
    navigate(`/mcq/details?jobId=${jobId}&evaluationId=${evaluationId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-100 via-indigo-100 to-purple-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-6 rounded-t-3xl">
          <h1 className="text-2xl sm:text-3xl font-bold">Frontend Developer MCQ Test</h1>
          <p className="mt-1 text-sm sm:text-base text-indigo-100">Please read the instructions carefully before starting</p>
        </div>

        <div className="px-8 py-6 space-y-5 text-gray-700 text-sm sm:text-base leading-relaxed">
          <div className="space-y-2">
            <p>🟢 <strong>Number of Questions:</strong><br />
              This test consists of 30 multiple-choice questions covering HTML, CSS, JavaScript, and related frontend technologies.</p>

            <p>⏱ <strong>Time Limit:</strong><br />
              You have 45 minutes to complete the test. A timer will be displayed at the top of the screen.</p>

            <p>🛑 <strong>Auto-Submit:</strong><br />
              The test will be automatically submitted when the time expires. Make sure to complete all questions before the time runs out.</p>

            <p>❌ <strong>Negative Marking:</strong><br />
              There is a penalty of 0.25 marks for each incorrect answer. Unanswered questions will not be penalized.</p>

            <p>🔁 <strong>Navigation:</strong><br />
              You can navigate between questions using the previous and next buttons. You can also jump to any question using the question panel.</p>

            <p>🚩 <strong>Flag for Review:</strong><br />
              You can mark questions for review and return to them later if you're unsure about the answer.</p>

            <p><strong>Tips for Success:</strong><br />
              Read each question carefully. Manage your time wisely and don’t spend too much time on a single question. If you’re unsure about an answer, you can flag the question and come back to it later.</p>
          </div>

          <div className="mt-6 border-t pt-4">
            <label className="inline-flex items-start gap-2 text-gray-600">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2"
              />
              <span className="text-sm sm:text-base">
                I have read and understood the instructions. I agree to follow the rules and guidelines for this assessment.
              </span>
            </label>
          </div>

          <div className="mt-4 text-center">
            <button
              onClick={handleStart}
              disabled={!agreed}
              className={`px-6 py-3 rounded-lg text-sm sm:text-base font-semibold transition-transform transform hover:scale-105 ${
                agreed
                  ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700"
                  : "bg-gray-300 text-gray-600 cursor-not-allowed"
              }`}
            >
              Start Test ➜
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InstructionPage;
