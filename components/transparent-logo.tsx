"use client";

import { useEffect, useState } from "react";

const SRC = "/assets/logo/fetchbox-logo.jpg";
let cachedTransparentUrl: string | null = null;

function isBackgroundPixel(r: number, g: number, b: number): boolean {
  // Match warm cream / off-white outer background of fetchbox-logo.jpg
  return r > 225 && g > 212 && b > 185 && Math.abs(r - g) < 35;
}

function removeOuterBackground(img: HTMLImageElement): string | null {
  const width = img.naturalWidth;
  const height = img.naturalHeight;
  if (!width || !height) return null;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const visited = new Uint8Array(width * height);
  const stack: number[] = [];

  const pushIfBg = (x: number, y: number) => {
    const idx = y * width + x;
    if (visited[idx]) return;
    const p = idx * 4;
    if (isBackgroundPixel(data[p] ?? 0, data[p + 1] ?? 0, data[p + 2] ?? 0)) {
      visited[idx] = 1;
      stack.push(idx);
    }
  };

  // Seed flood-fill from all four outer edges so interior white/cream text & fur stay intact
  for (let x = 0; x < width; x++) {
    pushIfBg(x, 0);
    pushIfBg(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    pushIfBg(0, y);
    pushIfBg(width - 1, y);
  }

  while (stack.length > 0) {
    const idx = stack.pop()!;
    const p = idx * 4;
    data[p + 3] = 0;

    const x = idx % width;
    const y = (idx - x) / width;

    if (x > 0) pushIfBg(x - 1, y);
    if (x < width - 1) pushIfBg(x + 1, y);
    if (y > 0) pushIfBg(x, y - 1);
    if (y < height - 1) pushIfBg(x, y + 1);
  }

  // Soften 1px anti-aliased fringe adjacent to cleared pixels
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = y * width + x;
      if (visited[idx]) continue;
      const hasClearedNeighbor =
        visited[idx - 1] ||
        visited[idx + 1] ||
        visited[idx - width] ||
        visited[idx + width];
      if (hasClearedNeighbor) {
        const p = idx * 4;
        const r = data[p] ?? 0;
        const g = data[p + 1] ?? 0;
        const b = data[p + 2] ?? 0;
        if (r > 205 && g > 190 && b > 165) {
          data[p + 3] = Math.min(data[p + 3] ?? 255, 110);
        }
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas.toDataURL("image/png");
}

export default function TransparentLogo({
  alt = "FetchBox",
  width = 148,
  height = 99,
  className,
}: {
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  const [src, setSrc] = useState<string>(cachedTransparentUrl ?? SRC);

  useEffect(() => {
    if (cachedTransparentUrl) {
      setSrc(cachedTransparentUrl);
      return;
    }

    let cancelled = false;
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (cancelled) return;
      try {
        const result = removeOuterBackground(img);
        if (result && !cancelled) {
          cachedTransparentUrl = result;
          setSrc(result);
        }
      } catch {
        // Fallback to original SRC if canvas is unavailable
      }
    };
    img.src = SRC;

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      decoding="async"
    />
  );
}
