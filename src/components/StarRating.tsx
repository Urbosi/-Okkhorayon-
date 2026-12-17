'use client';

import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  count?: number;
  size?: 'sm' | 'md';
  showEmptyText?: string;
}

export function StarRating({
  rating,
  count,
  size = 'sm',
  showEmptyText,
}: StarRatingProps) {
  const iconSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';

  if (count === 0 && showEmptyText) {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-[#6B7280]">
        <Star className={`${iconSize} text-[#D4C5A2]`} />
        <span>{showEmptyText}</span>
      </span>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="inline-flex items-center gap-0.5" aria-label={`Rating ${rating} out of 5`}>
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= Math.round(rating);
          return (
            <Star
              key={star}
              className={`${iconSize} ${
                filled
                  ? 'fill-[#C59B43] text-[#C59B43]'
                  : 'fill-transparent text-[#D6CCB5]'
              }`}
            />
          );
        })}
      </div>
      <span className="text-xs font-semibold text-[#1B4332]">
        {rating > 0 ? rating.toFixed(1) : '0.0'}
      </span>
      {typeof count === 'number' && (
        <span className="text-xs text-[#647067]">({count})</span>
      )}
    </div>
  );
}
