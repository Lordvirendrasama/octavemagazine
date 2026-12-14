import React, { useEffect, useRef } from 'react';

interface Props {
  poster?: string;
  videoUrl?: string;
  mode?: 'concert' | 'vinyl' | 'studio' | 'festival';
  playing?: boolean;
  className?: string;
}

export default function GenerativeFilmCanvas({
  poster = '/images/cover-session.jpg',
  videoUrl,
  playing = true,
  className = '',
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (videoUrl) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let t = Math.random() * 50;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      if (playing) t += 0.018;

      ctx.clearRect(0, 0, w, h);

      // Subtle architectural cobalt & silver telemetry waveform overlay
      ctx.save();
      ctx.strokeStyle = 'rgba(239, 0, 53, 0.78)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const y =
          h * 0.82 +
          Math.sin(x * 0.03 + t * 2.2) * (h * 0.045) +
          Math.cos(x * 0.07 - t * 1.4) * (h * 0.02);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Clean thin harmonic ring watermark
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.24, t * 0.2, t * 0.2 + Math.PI * 1.65);
      ctx.stroke();
      ctx.restore();

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [videoUrl, playing]);

  if (videoUrl) {
    return (
      <video
        src={videoUrl}
        poster={poster}
        autoPlay={playing}
        muted
        loop
        playsInline
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-zinc-900 ${className}`}>
      <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <canvas ref={canvasRef} width={640} height={380} className="pointer-events-none relative z-10 h-full w-full object-cover" />
    </div>
  );
}
