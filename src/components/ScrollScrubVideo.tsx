import React, { useEffect, useRef } from 'react';

interface ScrollScrubVideoProps {
  src: string;
  /** Scroll progress in [0, 1]. Moving forward plays forward; moving backward plays in reverse. */
  progress: number;
  ariaLabel: string;
  className?: string;
}

/**
 * Pure scroll-driven video frame scrubber with zero media-player UI.
 * Video remains paused at all times and seeks smoothly forward/backward
 * strictly in response to `progress` updates from page scrolling.
 */
export function ScrollScrubVideo({
  src,
  progress,
  ariaLabel,
  className = '',
}: ScrollScrubVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressRef = useRef(Math.max(0, Math.min(1, progress)));
  const durationRef = useRef(0);
  const virtTimeRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);

  const scheduleSync = () => {
    if (rafIdRef.current !== null) return;

    const tick = () => {
      const video = videoRef.current;
      const duration = durationRef.current;

      if (!video || !Number.isFinite(duration) || duration <= 0) {
        rafIdRef.current = null;
        return;
      }

      // Keep slightly inside duration so browsers never flash blank at exact end
      const maxTime = Math.max(0, duration - 0.04);
      const targetTime = progressRef.current * maxTime;
      const diff = targetTime - virtTimeRef.current;

      if (Math.abs(diff) <= 0.005) {
        virtTimeRef.current = targetTime;
        if (!video.seeking && Math.abs(video.currentTime - targetTime) > 0.004) {
          video.currentTime = targetTime;
        }
        rafIdRef.current = null;
        return;
      }

      // Smooth interpolation in both forward and reverse directions
      virtTimeRef.current += diff * 0.38;

      if (!video.seeking) {
        video.currentTime = Math.max(0, Math.min(maxTime, virtTimeRef.current));
      }

      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    rafIdRef.current = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    progressRef.current = Math.max(0, Math.min(1, progress));
    scheduleSync();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      durationRef.current = video.duration || 0;
      video.pause();
      const maxTime = Math.max(0, durationRef.current - 0.04);
      const initialTime = progressRef.current * maxTime;
      virtTimeRef.current = initialTime;
      video.currentTime = initialTime;
    };

    const handleSeeked = () => {
      const maxTime = Math.max(0, durationRef.current - 0.04);
      const targetTime = progressRef.current * maxTime;
      if (Math.abs(targetTime - video.currentTime) > 0.006) {
        scheduleSync();
      }
    };

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('seeked', handleSeeked);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('seeked', handleSeeked);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  return (
    <div className={`relative mx-auto w-full max-w-[760px] select-none ${className}`}>
      <div className="relative overflow-hidden rounded-sm shadow-[0_24px_60px_-24px_rgba(127,29,29,0.35)]">
        <video
          ref={videoRef}
          src={src}
          muted
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload nofullscreen noremoteplayback"
          tabIndex={-1}
          aria-label={ariaLabel}
          className="pointer-events-none block aspect-video w-full object-cover"
        />
        {/* Subtle warm atmospheric edge vignette so the scene blends into the page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#9F1239]/15"
        />
      </div>
    </div>
  );
}

interface EndingVideoStillProps {
  src: string;
  ariaLabel: string;
  className?: string;
}

/**
 * Displays the final peaceful embrace frame of the clip with zero player controls.
 */
export function EndingVideoStill({ src, ariaLabel, className = '' }: EndingVideoStillProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const seekToEnd = () => {
      video.pause();
      if (Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = Math.max(0, video.duration - 0.05);
      }
    };

    if (video.readyState >= 1) {
      seekToEnd();
    }

    video.addEventListener('loadedmetadata', seekToEnd);
    return () => video.removeEventListener('loadedmetadata', seekToEnd);
  }, [src]);

  return (
    <div className={`relative mx-auto w-full max-w-[720px] select-none ${className}`}>
      <div className="relative overflow-hidden rounded-sm shadow-[0_28px_70px_-24px_rgba(185,28,60,0.35)]">
        <video
          ref={videoRef}
          src={src}
          muted
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload nofullscreen noremoteplayback"
          tabIndex={-1}
          aria-label={ariaLabel}
          className="pointer-events-none block aspect-video w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_58%,rgba(255,228,214,0.28)_100%)] ring-1 ring-inset ring-[#E11D48]/15"
        />
      </div>
    </div>
  );
}
