import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function AssignmentQuestions() {
  const { jobId, evaluationId } = useParams(); // ✅ Include jobId
  const navigate = useNavigate();

  const [question, setQuestion] = useState(null);
  const [index, setIndex] = useState(0);
  const [submissions, setSubmissions] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchQuestion = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://evaluation-backend-hrwr.onrender.com/api/questions/assignment/${evaluationId}/${index}`
        );
        const data = await res.json();

        if (!res.ok) throw new Error(data.message || "Failed to fetch");

        if (data.question) {
          setQuestion(data.question);
          setError(null);
        } else {
          setQuestion(null);
          setError("No question found");
        }
      } catch (err) {
        console.error("Error fetching assignment question", err);
        setError(err.message || "Error fetching question");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestion();
  }, [evaluationId, index]);

  const handleChange = (id, value) =>
    setSubmissions((prev) => ({ ...prev, [id]: value }));

  const handleSubmit = () => {
    console.log("Submitted:", submissions);
    localStorage.setItem("assignment_submissions", JSON.stringify(submissions));
    // ✅ Correct redirection path with jobId
    navigate(`/assignment/${jobId}/${evaluationId}/submission`);
  };

  if (loading)
    return <p className="text-center">Loading assignment question...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (!question) return <p className="text-center">No question found</p>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-4">
        Question {index + 1}
      </h2>
      <div className="bg-white shadow rounded-lg p-6 mb-6 space-y-3">
        <h3 className="text-xl font-semibold">{question.title}</h3>
        <p className="text-gray-700">{question.description}</p>
        <div className="text-sm text-gray-600">
          ⏱ Duration: {question.durationHours} hours<br />
          🧮 Max Score: {question.maxScore}<br />
          📄 Format: {question.expectedAnswerFormat}
        </div>
      </div>

      {/* Submission input */}
      {question.submissionType === "file" ? (
        <div className="mb-4">
          <label className="block font-medium mb-2">Upload ZIP File</label>
          <input
            type="file"
            onChange={(e) => handleChange(question._id, e.target.files[0]?.name)}
            className="w-full border px-4 py-2 rounded"
          />
        </div>
      ) : (
        <div className="mb-4">
          <label className="block font-medium mb-2">GitHub Repo Link</label>
          <input
            type="url"
            onChange={(e) => handleChange(question._id, e.target.value)}
            placeholder="https://github.com/your-repo"
            className="w-full border px-4 py-2 rounded"
          />
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={() => index > 0 && setIndex((i) => i - 1)}
          disabled={index === 0}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <button
          onClick={() => setIndex((i) => i + 1)}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Next
        </button>
      </div>

      {/* Final submit */}
      <div className="mt-6 text-center">
        <button
          onClick={handleSubmit}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"
        >
          📤 Submit Assignment
        </button>
      </div>
    </div>
  );
}

export default AssignmentQuestions;
