import { Route, Routes } from 'react-router-dom';

// Common Pages
import Home from '../pages/Home';
import Coding from '../pages/Coding';
import Mcq from '../pages/Mcq';
import VerifyToken from '../pages/VerifyToken';

// MCQ Flow Pages
import InstructionPage from '../pages/mcq/InstructionPage';
import CandidateDetailsPage from '../pages/mcq/CandidateDetailsPage';
import MCQTestPage from '../pages/mcq/MCQTestPage';
import ReviewPage from '../pages/mcq/ReviewPage';
import ThankYouPage from '../pages/mcq/ThankYouPage';

// Assignment Flow Pages
import AssignmentInstructions from '../pages/assignment/AssignmentInstructions';
import AssignmentQuestions from '../pages/assignment/AssignmentQuestions';
import AssignmentSubmission from '../pages/assignment/AssignmentSubmission';

function AppRoute() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Assignment Flow */}
      <Route path="/assignment/:jobId/:evaluationId" element={<AssignmentInstructions />} />
      <Route path="/assignment/:jobId/:evaluationId/questions/:index?" element={<AssignmentQuestions />} />
      <Route path="/assignment/:jobId/:evaluationId/submission" element={<AssignmentSubmission />} />

      {/* Coding Test */}
      <Route path="/coding/:jobId/:evaluationId" element={<Coding />} />

      {/* MCQ Flow */}
      <Route path="/mcq/:jobId/:evaluationId" element={<Mcq />} />
      <Route path="/mcq/instructions" element={<InstructionPage />} />
      <Route path="/mcq/details" element={<CandidateDetailsPage />} />
      <Route path="/mcq/test" element={<MCQTestPage />} />
      <Route path="/mcq/test/:evaluationId" element={<MCQTestPage />} />
      <Route path="/mcq/review" element={<ReviewPage />} />
      <Route path="/mcq/thankyou" element={<ThankYouPage />} />

      {/* Token Verification */}
      <Route path="/verify-token/:token" element={<VerifyToken />} />
    </Routes>
  );
}

export default AppRoute;
