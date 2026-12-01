import React, { useState } from 'react';

export interface RecipePhotoProps {
  readonly src: string;
  readonly alt: string;
  readonly fallbackEmoji: string;
  readonly className?: string;
}

export const RecipePhoto: React.FC<RecipePhotoProps> = ({
  src,
  alt,
  fallbackEmoji,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-primary-container via-surface-low to-surface-high dark:from-primary-container-dark dark:via-surface-low-dark dark:to-surface-high-dark text-5xl select-none ${className}`}
        role="img"
      >
        <span>{fallbackEmoji}</span>
      </div>
    );
  }

  return (
    <img
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setHasError(true)}
      src={src}
    />
  );
};

export default RecipePhoto;
