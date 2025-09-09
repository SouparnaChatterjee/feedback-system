import React, { useState } from "react";
import { Feedback, Rating } from "../types";

interface FeedbackFormProps {
  onSubmit: (feedback: Feedback) => void;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ onSubmit }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comments, setComments] = useState("");
  const [serviceRating, setServiceRating] = useState<Rating>(Rating.GOOD);
  const [foodRating, setFoodRating] = useState<Rating>(Rating.GOOD);
  const [ambienceRating, setAmbienceRating] = useState<Rating>(Rating.GOOD);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newFeedback: Feedback = {
      id: Date.now(),
      name,
      email,
      comments,
      serviceRating,
      foodRating,
      ambienceRating,
      createdAt: new Date().toISOString(),
    };

    onSubmit(newFeedback);

    // reset form
    setName("");
    setEmail("");
    setComments("");
    setServiceRating(Rating.GOOD);
    setFoodRating(Rating.GOOD);
    setAmbienceRating(Rating.GOOD);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}
    >
      <h2>Customer Feedback</h2>
      <label>
        Name:
        <input
          type="text"
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <br />

      <label>
        Email:
        <input
          type="email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <br />

      <label>
        Comments:
        <textarea
          value={comments}
          required
          onChange={(e) => setComments(e.target.value)}
        />
      </label>
      <br />

      <label>
        Service Rating:
        <select
          value={serviceRating}
          onChange={(e) => setServiceRating(e.target.value as Rating)}
        >
          {Object.values(Rating).map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </label>
      <br />

      <label>
        Food Rating:
        <select
          value={foodRating}
          onChange={(e) => setFoodRating(e.target.value as Rating)}
        >
          {Object.values(Rating).map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </label>
      <br />

      <label>
        Ambience Rating:
        <select
          value={ambienceRating}
          onChange={(e) => setAmbienceRating(e.target.value as Rating)}
        >
          {Object.values(Rating).map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </label>
      <br />

      <button type="submit">Submit Feedback</button>
    </form>
  );
};

export default FeedbackForm;
