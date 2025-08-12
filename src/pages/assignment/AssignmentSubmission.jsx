import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AssignmentSubmission() {
  const navigate = useNavigate();

  const [videoFile, setVideoFile] = useState(null);
  const [githubLink, setGithubLink] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [questionId, setQuestionId] = useState("");

  // ✅ Updated Candidate Info
  const candidateId = "6857a74fd9fb43b39d64fdfd";
  const jobId = "68579f1bc83b14e7669a5baf";
  const evaluationId = "687de85ddbd56d7cc2d62d07";

  // 🔹 Fetch Question ID
  useEffect(() => {
    const fetchQuestionId = async () => {
      try {
        const res = await fetch(
          `https://evaluation-backend-hrwr.onrender.com/api/questions/assignment/${evaluationId}/0`
        );
        const data = await res.json();
        if (data?.question?._id) {
          setQuestionId(data.question._id);
          console.log("✅ Question ID fetched:", data.question._id);
        } else {
          alert("❌ Could not fetch question ID");
        }
      } catch (err) {
        console.error("❌ Error fetching question ID:", err);
      }
    };
    fetchQuestionId();
  }, [evaluationId]);

  const handleFinalSubmit = async () => {
    try {
      setUploading(true);

      if (!candidateId || !evaluationId || !jobId || !githubLink.trim() || !questionId) {
        alert("❗ Please fill all required fields and ensure question ID is loaded.");
        setUploading(false);
        return;
      }

      let videoUrl = undefined;

      // 🎥 Optional video upload
      if (videoFile) {
        const presignRes = await fetch(
          "https://evaluation-backend-hrwr.onrender.com/api/submissions/assignment/presign",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fileName: videoFile.name.replace(/\s/g, "_"),
              fileType: videoFile.type,
            }),
          }
        );

        const { uploadUrl, fileUrl, message: presignMessage } = await presignRes.json();

        if (!presignRes.ok) {
          throw new Error(presignMessage || "Presigned URL error");
        }

        await fetch(uploadUrl, {
          method: "PUT",
          headers: { "Content-Type": videoFile.type },
          body: videoFile,
        });

        videoUrl = fileUrl;
      }

      // ✅ Corrected payload
      const payload = {
        candidateId,
        jobId,
        evaluationId,
        submissions: [
          {
            questionId: questionId,
            answerText: githubLink.trim(),
          }
        ],
        notes: notes.trim(),
        ...(videoUrl && { videoUrl }),
      };

      console.log("📦 Payload to submit:", payload);

      const submissionRes = await fetch(
        "https://evaluation-backend-hrwr.onrender.com/api/submissions/assignment/submit",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const result = await submissionRes.json();

      if (!submissionRes.ok) {
        console.error("❌ Backend response:", result);
        alert(`❌ Submission failed: ${result.message || result.error || "Unknown error"}`);
        return;
      }

      console.log("✅ Submission successful:", result);
      setSubmitted(true);
    } catch (error) {
      console.error("❌ Error during submission:", error);
      alert(`❌ Error submitting assignment: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const goToHome = () => navigate("/");

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 space-y-4 bg-gradient-to-br from-green-50 via-white to-blue-100">
        <h2 className="text-3xl font-bold text-green-600">✅ Assignment Submitted Successfully!</h2>
        <p className="text-gray-700">Your submission has been recorded. Thank you!</p>
        <button
          onClick={goToHome}
          className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition-all"
        >
          🏠 Go to Homepage
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-tr from-purple-100 via-blue-100 to-pink-100 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl shadow-2xl border border-gray-200">
        <h1 className="text-3xl font-extrabold text-center text-indigo-700 mb-10">
          📤 Final Assignment Submission
        </h1>

        {/* 🎥 Video Upload */}
        <div className="mb-8">
          <label className="block text-lg font-medium mb-2">🎥 Upload Explanation Video (Optional)</label>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideoFile(e.target.files[0])}
            className="w-full border rounded-lg px-4 py-2"
          />
        </div>

        {/* 💻 GitHub Link */}
        <div className="mb-8">
          <label className="block text-lg font-medium mb-2">💻 GitHub Repository Link</label>
          <input
            type="url"
            value={githubLink}
            onChange={(e) => setGithubLink(e.target.value)}
            placeholder="https://github.com/your-repo"
            className="w-full border rounded-lg px-4 py-2"
            required
          />
        </div>

        {/* 📝 Notes */}
        <div className="mb-10">
          <label className="block text-lg font-medium mb-2">📝 Notes / Explanation</label>
          <textarea
            rows="5"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add your notes or explanations here..."
            className="w-full border rounded-lg px-4 py-2 resize-none"
          />
        </div>

        {/* 🚀 Submit Button */}
        <div className="flex justify-center">
          <button
            onClick={handleFinalSubmit}
            disabled={uploading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-xl shadow-md transition-all disabled:opacity-50"
          >
            {uploading ? "Uploading..." : "🚀 Submit Final Assignment"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AssignmentSubmission;
