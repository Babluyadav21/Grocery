import { Star } from 'lucide-react';

export default function RatingStars({ rating = 0, reviews, size = 14, showValue = true }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            size={size}
            className={n <= Math.round(rating) ? 'fill-citrus-500 text-citrus-500' : 'fill-transparent text-ink/20 dark:text-cream/20'}
          />
        ))}
      </div>
      {showValue && (
        <span className="text-xs text-ink/60 dark:text-cream/60">
          {rating.toFixed(1)} {reviews ? `(${reviews})` : ''}
        </span>
      )}
    </div>
  );
}
