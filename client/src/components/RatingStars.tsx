import { Star } from "lucide-react";
export default function RatingStars({ value, label = true }: { value: number; label?: boolean }) {
  const rounded = Math.round(value);
  return <span className="rating-stars" aria-label={`${value.toFixed(1)} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((star) => <Star key={star} aria-hidden="true" fill={star <= rounded ? "currentColor" : "none"} />)}
    {label && <strong>{value.toFixed(1)}</strong>}
  </span>;
}
