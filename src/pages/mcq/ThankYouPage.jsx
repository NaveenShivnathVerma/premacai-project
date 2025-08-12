// File: src/pages/mcq/ThankYouPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";

function ThankYouPage() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-green-50 via-white to-teal-100 px-4">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-2xl border border-green-100 p-8 sm:p-10 text-center">
        <div className="flex flex-col items-center space-y-4">
          <CheckCircle size={60} className="text-green-500" />
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Thank You for Completing the Test!</h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Your responses have been successfully submitted. We appreciate your time and effort.
          </p>

          <div className="mt-6 border-t pt-6 w-full">
            <p className="text-gray-700 text-sm sm:text-base">
              You will be notified via email regarding the next steps in the hiring process.
            </p>
            <button
              onClick={handleGoHome}
              className="mt-6 px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white rounded-lg text-sm sm:text-base font-semibold transition-transform transform hover:scale-105"
            >
              Go to Homepage
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ThankYouPage;
