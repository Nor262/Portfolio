import { useEffect, useState } from 'react';

let cachedGrainUrl: string | null = null;

function getGrainTextureUrl(): string {
  if (cachedGrainUrl) return cachedGrainUrl;
  if (typeof document === 'undefined') return '';
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const light = Math.random() > 0.5;
    if (light) {
      d[i] = 255;
      d[i + 1] = 255;
      d[i + 2] = 255;
      d[i + 3] = Math.floor(Math.random() * 145);
    } else {
      d[i] = 3;
      d[i + 1] = 35;
      d[i + 2] = 108;
      d[i + 3] = Math.floor(Math.random() * 165);
    }
  }
  ctx.putImageData(img, 0, 0);
  cachedGrainUrl = canvas.toDataURL('image/png');
  return cachedGrainUrl;
}

interface FilmGrainProps {
  className?: string;
  opacity?: number;
}

export function FilmGrain({ className = '', opacity }: FilmGrainProps) {
  const [grainUrl, setGrainUrl] = useState<string>('');
  const [tileSize, setTileSize] = useState<number>(256);

  useEffect(() => {
    setGrainUrl(getGrainTextureUrl());
    const onResize = () => {
      const scale = Math.max(1, Math.min(1.6, window.innerWidth / 1280));
      setTileSize(Math.round(256 * scale));
    };
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (!grainUrl) return null;

  return (
    <div
      className={`ws-grain ${className}`}
      aria-hidden="true"
      style={{
        backgroundImage: `url(${grainUrl})`,
        backgroundSize: `${tileSize}px ${tileSize}px`,
        opacity,
      }}
    />
  );
}
