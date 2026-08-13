import { Star } from "lucide-react";
export default function RatingInput({ value, onChange, disabled = false }: { value: number; onChange: (rating: number) => void; disabled?: boolean }) {
  return <div className="rating-input" role="radiogroup" aria-label="Your rating">
    {[1, 2, 3, 4, 5].map((rating) => <button key={rating} type="button" role="radio" aria-checked={value === rating} aria-label={`${rating} star${rating > 1 ? "s" : ""}`} disabled={disabled} onClick={() => onChange(rating)}><Star aria-hidden="true" fill={rating <= value ? "currentColor" : "none"} /><span>{rating}</span></button>)}
  </div>;
}
