import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ReviewPage() {
  const navigate = useNavigate();
  const [summary, setSummary] = useState({
    total: 0,
    attempted: 0,
    unattempted: 0,
  });

  useEffect(() => {
    try {
      const rawAnswers = JSON.parse(localStorage.getItem("mcq_answers")) || [];

      // Filter valid non-null answers only
      const validAnswers = rawAnswers.filter(
        (ans) => ans && typeof ans === "object"
      );

      const total = validAnswers.length;
      const attempted = validAnswers.filter(
        (ans) => ans.selectedOption !== null
      ).length;
      const unattempted = total - attempted;

      setSummary({ total, attempted, unattempted });
    } catch (error) {
      console.error("Error reading from localStorage:", error);
    }
  }, []);

  const handleBackToTest = () => {
    navigate(-1); // Go back to previous page (MCQ page)
  };

  const handleSubmitFinal = () => {
    navigate("/mcq/thankyou");
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-purple-100 via-pink-100 to-blue-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl bg-white shadow-2xl rounded-3xl overflow-hidden border border-gray-100">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-6 px-8">
          <h1 className="text-3xl font-extrabold">🧾 Test Summary</h1>
          <p className="mt-2 text-sm text-purple-100">Review your test progress below.</p>
        </div>

        <div className="p-8 space-y-6 text-center text-gray-800">
          <div className="grid grid-cols-3 gap-4 text-lg font-medium">
            <div className="bg-gray-100 rounded-xl py-4 shadow-inner">
              <p className="text-gray-500">Total Questions</p>
              <p className="text-2xl text-blue-600">{summary.total}</p>
            </div>
            <div className="bg-green-100 rounded-xl py-4 shadow-inner">
              <p className="text-gray-500">Attempted</p>
              <p className="text-2xl text-green-700">{summary.attempted}</p>
            </div>
            <div className="bg-red-100 rounded-xl py-4 shadow-inner">
              <p className="text-gray-500">Unattempted</p>
              <p className="text-2xl text-red-600">{summary.unattempted}</p>
            </div>
          </div>

          <div className="flex justify-between gap-4 pt-6">
            <button
              onClick={handleBackToTest}
              className="w-1/2 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-white rounded-lg font-semibold transition"
            >
              ← Back to Test
            </button>

            <button
              onClick={handleSubmitFinal}
              className="w-1/2 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition"
            >
              ✅ Submit & Finish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReviewPage;
