import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CandidateDetailsPage() {
  const navigate = useNavigate();

  // ✅ Hardcoded real IDs
  const realJobId = "688de98d9e0dc34f5a2a4a2f";
  const realEvalId = "687de1dddbd56d7cc2d62c9e";

  const [formData, setFormData] = useState({
    evaluationId: realEvalId,
    jobId: realJobId,
    name: "",
    email: "",
    agree: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.agree) {
      alert("Please accept the terms & conditions.");
      return;
    }

    if (!formData.name || !formData.email) {
      alert("Please fill all fields");
      return;
    }

    // Navigate with hardcoded values
    navigate(`/mcq/test?jobId=${realJobId}&evaluationId=${realEvalId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-6 px-8">
          <h1 className="text-3xl font-extrabold">Candidate Registration</h1>
          <p className="mt-2 text-sm text-blue-100">Fill in your details to proceed with the test</p>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Evaluation ID</label>
            <input
              type="text"
              name="evaluationId"
              value={formData.evaluationId}
              disabled
              className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Job ID</label>
            <input
              type="text"
              name="jobId"
              value={formData.jobId}
              disabled
              className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="flex items-start">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
              className="mt-1 mr-3 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              required
            />
            <label className="text-sm text-gray-600 leading-tight">
              I agree to the <span className="text-blue-600 font-medium hover:underline cursor-pointer">Terms & Conditions</span>.
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-2.5 rounded-lg transition-transform transform hover:scale-[1.02]"
          >
            Start Test
          </button>
        </form>
      </div>
    </div>
  );
}

export default CandidateDetailsPage;
