"use client";

import { useState, useEffect } from "react";

const RAW_IMG = "/quran-logo.png";


/**
 * Loads the calligraphy PNG and removes black background via canvas.
 * Returns a transparent data URL once processing completes.
 */
export function useTransparentCalligraphy(): string | null {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const brightness = (r + g + b) / 3;

        if (brightness < 45) {
          data[i + 3] = 0;
        } else if (brightness < 80) {
          const alpha = Math.round(((brightness - 45) / 35) * 255);
          data[i + 3] = alpha;
        }
      }

      ctx.putImageData(imageData, 0, 0);
      setUrl(canvas.toDataURL("image/png"));
    };
    img.src = RAW_IMG;
  }, []);

  return url;
}
