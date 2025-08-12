import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";

function VerifyToken() {
  const { token } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await fetch(`https://evaluation-backend-hrwr.onrender.com/api/link/verify-token/${token}`);
        const data = await res.json();

        if (data.valid) {
          const { applicationId, evaluationId, subRound } = data.payload;
          if (subRound === "mcq") {
            navigate(`/mcq/instructions?jobId=${applicationId}&evaluationId=${evaluationId}`);
          } else {
            console.error("Unsupported subRound type");
          }
        } else {
          console.error("Token expired or invalid");
          navigate("/invalid-token"); // Make a fallback error page if needed
        }
      } catch (err) {
        console.error("Token verification error", err);
      }
    };

    verify();
  }, [token, navigate]);

  return <p className="text-center mt-10 text-gray-600">Verifying your token, please wait...</p>;
}

export default VerifyToken;
