// src/pages/MCQPage.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function MCQPage() {
  const { evaluationId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  // Fixed IDs from your message
  const candidateId = "64a8e3bd5d793801b302ed2b";
  const jobId = "68579f1bc83b14e7669a5baf";

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await fetch(
          `https://evaluation-backend-hrwr.onrender.com/api/questions/mcq/${evaluationId}`
        );
        const data = await res.json();
        setQuestions(data.questions || []);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching MCQ questions:", err);
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [evaluationId]);

  const handleSelect = (questionId, optionId) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        candidateId,
        jobId,
        evaluationId,
        answers: Object.entries(answers).map(([questionId, selectedOption]) => ({
          questionId,
          selectedOption,
        })),
      };

      const res = await fetch(
        `https://evaluation-backend-hrwr.onrender.com/api/questions/mcq/submit`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const result = await res.json();
      console.log("MCQ submit result:", result);
      alert("MCQ submitted successfully!");
    } catch (err) {
      console.error("Error submitting MCQ:", err);
      alert("Failed to submit MCQ");
    }
  };

  if (loading) return <p>Loading questions...</p>;

  return (
    <div>
      <h1>MCQ Test</h1>
      {questions.map((q, index) => (
        <div key={q._id}>
          <h3>
            {index + 1}. {q.question}
          </h3>
          {q.options.map((opt) => (
            <label key={opt._id}>
              <input
                type="radio"
                name={q._id}
                value={opt._id}
                checked={answers[q._id] === opt._id}
                onChange={() => handleSelect(q._id, opt._id)}
              />
              {opt.text}
            </label>
          ))}
        </div>
      ))}
      <button onClick={handleSubmit}>Submit MCQ</button>
    </div>
  );
}

export default MCQPage;
