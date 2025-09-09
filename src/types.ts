export enum Rating {
  POOR = "Poor",
  AVERAGE = "Average",
  GOOD = "Good",
  EXCELLENT = "Excellent",
}

export interface Feedback {
  id: number;
  name: string;
  email: string;
  comments: string;
  serviceRating: Rating;
  foodRating: Rating;
  ambienceRating: Rating;
  createdAt: string;
}
