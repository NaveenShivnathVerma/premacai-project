import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function MCQTestPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const evaluationId = searchParams.get("evaluationId");

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://evaluation-backend-hrwr.onrender.com/api/questions/mcq/${evaluationId}`
        );
        const data = await res.json();

        if (Array.isArray(data.questions) && data.questions.length > 0) {
          const initialAnswers = data.questions.map((q) => ({
            questionId: q._id || q.id,
            selectedOption: null,
          }));

          // Clear localStorage if evaluationId changed
          const stored = JSON.parse(localStorage.getItem("mcq_answers"));
          const validStored =
            Array.isArray(stored) &&
            stored.length === data.questions.length &&
            stored.every((a) => a?.questionId);

          const finalAnswers = validStored ? stored : initialAnswers;

          setQuestions(data.questions);
          setAnswers(finalAnswers);
          setSelected(finalAnswers[currentIndex]?.selectedOption || null);

          localStorage.setItem("mcq_answers", JSON.stringify(finalAnswers));
        } else {
          console.error("Invalid question data:", data);
        }
      } catch (err) {
        console.error("Failed to fetch questions", err);
      }
      setLoading(false);
    };

    if (evaluationId) {
      fetchQuestions();
    } else {
      setLoading(false);
    }
  }, [evaluationId]);

  const currentQuestion = questions[currentIndex];

  const handleOptionChange = (optionText) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentIndex].selectedOption = optionText;
    setAnswers(updatedAnswers);
    setSelected(optionText);
    localStorage.setItem("mcq_answers", JSON.stringify(updatedAnswers));
  };

  const clearSelectedOption = () => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentIndex].selectedOption = null;
    setAnswers(updatedAnswers);
    setSelected(null);
    localStorage.setItem("mcq_answers", JSON.stringify(updatedAnswers));
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prev = currentIndex - 1;
      setCurrentIndex(prev);
      setSelected(answers[prev]?.selectedOption || null);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      const next = currentIndex + 1;
      setCurrentIndex(next);
      setSelected(answers[next]?.selectedOption || null);
    }
  };

  const handleSubmit = () => {
    // Navigate to review page
    navigate("/mcq/review");
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-100 via-purple-100 to-pink-100 py-10 px-4 flex justify-center items-center">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-6 rounded-t-3xl">
          <h1 className="text-3xl font-extrabold">📝 Assessment Test</h1>
          <p className="text-sm mt-1 text-blue-100">
            Question {currentIndex + 1} of {questions.length}
          </p>
        </div>

        <div className="px-8 py-6">
          {loading ? (
            <div className="text-center py-20 text-lg text-gray-600">
              ⏳ Loading questions...
            </div>
          ) : currentQuestion ? (
            <>
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                {currentQuestion.questionText || "No question text"}
              </h2>

              <div className="space-y-3">
                {currentQuestion.options?.map((option, index) => (
                  <label
                    key={index}
                    className={`flex items-center gap-3 border rounded-xl px-4 py-3 cursor-pointer transition-all ${
                      selected === option.text
                        ? "bg-blue-100 border-blue-500 shadow-md"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`question-${currentIndex}`}
                      value={option.text}
                      checked={selected === option.text}
                      onChange={() => handleOptionChange(option.text)}
                      className="w-4 h-4 accent-blue-600"
                    />
                    <span className="text-gray-800">{option.text}</span>
                  </label>
                )) || (
                  <p className="text-sm text-red-500">No options available.</p>
                )}
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  onClick={clearSelectedOption}
                  className="text-sm text-red-500 hover:underline"
                >
                  Clear Selection
                </button>
              </div>

              <div className="mt-6 flex justify-between items-center">
                <button
                  onClick={handlePrevious}
                  disabled={currentIndex === 0}
                  className="px-5 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg disabled:opacity-50"
                >
                  ← Previous
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentIndex === questions.length - 1}
                  className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg disabled:opacity-50"
                >
                  Next →
                </button>
              </div>

              <div className="mt-8 border-t pt-4 flex flex-col sm:flex-row items-center justify-between">
                <div className="flex flex-wrap gap-2 justify-center mb-4 sm:mb-0">
                  {answers.map((ans, idx) => (
                    <div
                      key={idx}
                      className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-semibold transition ${
                        idx === currentIndex
                          ? "bg-blue-600 text-white"
                          : ans?.selectedOption
                          ? "bg-green-500 text-white"
                          : "bg-gray-200 text-gray-800"
                      }`}
                    >
                      {idx + 1}
                    </div>
                  ))}
                </div>
                <button
                  onClick={handleSubmit}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-semibold"
                >
                  Submit Test
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-10 text-red-500">No question found.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MCQTestPage;
