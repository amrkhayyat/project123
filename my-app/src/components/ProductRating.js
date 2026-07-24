import { Star } from "lucide-react";

function ProductRating({
  rating = 4.5,
  reviews = 125,
  size = 18,
}) {
  return (
    <div className="d-flex align-items-center gap-2">

      <div className="d-flex">

        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            fill={star <= Math.floor(rating) ? "#ffc107" : "none"}
            color="#ffc107"
            strokeWidth={2}
          />
        ))}

      </div>

      <span className="fw-semibold">
        {rating}
      </span>

      <span className="text-muted">
        ({reviews} Reviews)
      </span>

    </div>
  );
}

export default ProductRating;