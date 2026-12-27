'use client';

import Image, { type ImageProps } from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { MEDIA_BLUR_MAP } from '@/data/mediaBlur';
import { cn } from '@/lib/utils';

interface FadeImageProps extends Omit<ImageProps, 'onLoad'> {
  wrapperClassName?: string;
}

export function FadeImage({
  className,
  wrapperClassName,
  fill,
  alt,
  priority,
  src,
  placeholder,
  blurDataURL,
  sizes,
  quality = 82,
  ...props
}: FadeImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const autoBlur =
    typeof src === 'string' && !blurDataURL ? MEDIA_BLUR_MAP[src] : undefined;
  const resolvedBlur = blurDataURL ?? autoBlur;
  const resolvedPlaceholder =
    placeholder ?? (resolvedBlur ? 'blur' : 'empty');

  const [loaded, setLoaded] = useState(Boolean(priority));

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else if (priority) {
      setLoaded(true);
    }
  }, [src, priority]);

  const hasTransformTransition = Boolean(className?.includes('transition-transform'));

  const imgEl = (
    <Image
      {...props}
      ref={imgRef}
      src={src}
      alt={alt}
      fill={fill}
      priority={priority}
      sizes={sizes}
      quality={quality}
      placeholder={resolvedPlaceholder}
      blurDataURL={resolvedPlaceholder === 'blur' ? resolvedBlur : undefined}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      className={cn(
        'duration-500 ease-out',
        className,
        hasTransformTransition
          ? 'transition-[opacity,filter,transform]'
          : 'transition-[opacity,filter]',
        resolvedPlaceholder === 'blur'
          ? loaded
            ? 'opacity-100 blur-0'
            : 'opacity-100 blur-[4px]'
          : loaded
          ? 'opacity-100'
          : 'opacity-0'
      )}
    />
  );

  if (fill) {
    return (
      <div className={cn('relative overflow-hidden bg-surface-mint', wrapperClassName)}>
        {imgEl}
      </div>
    );
  }

  return imgEl;
}
