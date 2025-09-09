import React from "react";
import { Feedback } from "../types";

interface FeedbackListProps {
  feedbacks: Feedback[];
}

const FeedbackList: React.FC<FeedbackListProps> = ({ feedbacks }) => {
  if (feedbacks.length === 0) {
    return <p>No feedback submitted yet.</p>;
  }

  return (
    <div>
      <h2>All Feedback</h2>
      <table border={1} cellPadding={8} style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Comments</th>
            <th>Service</th>
            <th>Food</th>
            <th>Ambience</th>
            <th>Submitted</th>
          </tr>
        </thead>
        <tbody>
          {feedbacks.map((f) => (
            <tr key={f.id}>
              <td>{f.name}</td>
              <td>{f.email}</td>
              <td>{f.comments}</td>
              <td>{f.serviceRating}</td>
              <td>{f.foodRating}</td>
              <td>{f.ambienceRating}</td>
              <td>{new Date(f.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FeedbackList;
