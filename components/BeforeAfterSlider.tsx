'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeftRight } from 'lucide-react';
import { MEDIA_BLUR_MAP } from '@/data/mediaBlur';
import { cn } from '@/lib/utils';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
  ariaLabel?: string;
  heightClassName?: string;
  compactButtons?: boolean;
  resetKey?: string | number;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel = 'Trước điều trị',
  afterLabel = 'Sau điều trị',
  ariaLabel = 'Kéo đường ngăn cách hoặc bấm vào một bên để xem toàn bộ ảnh trước và sau điều trị',
  heightClassName = 'h-72 sm:h-80',
  compactButtons = false,
  resetKey,
}: BeforeAfterSliderProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [stageWidth, setStageWidth] = useState(680);
  const dragMovedRef = useRef(false);
  const startXRef = useRef(0);

  useEffect(() => {
    setPercent(50);
  }, [resetKey, beforeSrc, afterSrc]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    function syncWidth() {
      if (el && el.offsetWidth > 0) {
        setStageWidth(el.offsetWidth);
      }
    }
    syncWidth();

    const observer = new ResizeObserver(syncWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function updateFromClientX(clientX: number) {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setPercent(next);
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest('button')) return;
    setDragging(true);
    dragMovedRef.current = Boolean((e.target as HTMLElement).closest('[role="slider"]'));
    startXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    if (Math.abs(e.clientX - startXRef.current) > 4) {
      dragMovedRef.current = true;
    }
    if (dragMovedRef.current) {
      updateFromClientX(e.clientX);
    }
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    setDragging(false);
    if (!dragMovedRef.current) {
      const el = stageRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0) {
          setPercent((e.clientX - rect.left) / rect.width < 0.5 ? 100 : 0);
        }
      }
    }
  }

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => setDragging(false)}
      className={cn(
        'relative w-full cursor-pointer select-none overflow-hidden rounded-lg bg-surface-mint touch-none',
        heightClassName
      )}
    >
      {/* After Image (Base layer) */}
      <Image
        src={afterSrc}
        alt={afterAlt}
        fill
        quality={85}
        placeholder={MEDIA_BLUR_MAP[afterSrc] ? 'blur' : 'empty'}
        blurDataURL={MEDIA_BLUR_MAP[afterSrc]}
        sizes="(max-width: 1024px) 100vw, 55vw"
        referrerPolicy="no-referrer"
        className="pointer-events-none object-cover"
      />

      {/* Before Image (Clipped layer) */}
      <div
        className={cn(
          'pointer-events-none absolute inset-y-0 left-0 overflow-hidden',
          !dragging && 'transition-[width] duration-300 ease-out'
        )}
        style={{ width: `${percent}%` }}
      >
        <div className="relative h-full" style={{ width: stageWidth }}>
          <Image
            src={beforeSrc}
            alt={beforeAlt}
            fill
            quality={85}
            placeholder={MEDIA_BLUR_MAP[beforeSrc] ? 'blur' : 'empty'}
            blurDataURL={MEDIA_BLUR_MAP[beforeSrc]}
            sizes="(max-width: 1024px) 100vw, 55vw"
            referrerPolicy="no-referrer"
            className="pointer-events-none object-cover"
          />
        </div>
      </div>

      {/* Divider Handle */}
      <div
        role="slider"
        tabIndex={0}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        aria-label={ariaLabel}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPercent((p) => Math.max(0, p - 10));
          if (e.key === 'ArrowRight') setPercent((p) => Math.min(100, p + 10));
        }}
        className={cn(
          'absolute inset-y-0 -ml-4 flex w-8 cursor-ew-resize justify-center focus-visible:outline-none',
          !dragging && 'transition-[left] duration-300 ease-out'
        )}
        style={{ left: `${percent}%` }}
      >
        <div className="h-full w-0.5 bg-surface-card shadow-md" />
        <div className="absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-champagne-gold bg-surface-card text-light-primary shadow-md">
          <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setPercent(100);
        }}
        className={cn(
          'absolute left-3 top-3 z-10 rounded-full bg-light-on-surface/85 font-label text-label-sm text-light-on-primary transition-colors hover:bg-light-on-surface',
          compactButtons ? 'px-2.5 py-0.5' : 'px-3 py-1'
        )}
      >
        {beforeLabel}
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setPercent(0);
        }}
        className={cn(
          'absolute right-3 top-3 z-10 rounded-full bg-light-primary/95 font-label text-label-sm text-light-on-primary transition-colors hover:bg-light-primary',
          compactButtons ? 'px-2.5 py-0.5' : 'px-3 py-1'
        )}
      >
        {afterLabel}
      </button>
    </div>
  );
}
