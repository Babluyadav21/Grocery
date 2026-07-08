import { useState } from 'react';
import { Star } from 'lucide-react';

export default function StarRatingInput({ value, onChange, size = 22 }) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          aria-label={`Rate ${n} out of 5`}
          className="p-0.5"
        >
          <Star
            size={size}
            className={
              n <= (hover || value)
                ? 'fill-citrus-500 text-citrus-500'
                : 'fill-transparent text-ink/20 dark:text-cream/20'
            }
          />
        </button>
      ))}
    </div>
  );
}
