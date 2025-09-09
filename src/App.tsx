import React, { useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import { Feedback } from "./types";

const App: React.FC = () => {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);

  const handleAddFeedback = (feedback: Feedback) => {
    setFeedbacks((prev) => [feedback, ...prev]);
  };

  return (
    <div style={{ margin: "2rem" }}>
      <h1>Aromatic Bar - Feedback System</h1>
      <FeedbackForm onSubmit={handleAddFeedback} />
      <hr style={{ margin: "2rem 0" }} />
      <FeedbackList feedbacks={feedbacks} />
    </div>
  );
};

export default App;
