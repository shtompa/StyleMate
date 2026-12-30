"use client";

import Image from "next/image";
import { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  className?: string;
  preload?: boolean;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
}

export function SafeImage({
  src,
  alt,
  fallbackSrc = "/images/outfits/hero-editorial.jpg",
  fill,
  width,
  height,
  sizes,
  className,
  preload = false,
  loading,
  fetchPriority,
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const activeSrc = failedSrc === src ? fallbackSrc : src;

  return (
    <Image
      src={activeSrc}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      className={className}
      preload={preload}
      loading={preload ? "eager" : loading}
      fetchPriority={fetchPriority}
      onError={() => {
        if (activeSrc !== fallbackSrc) {
          setFailedSrc(src);
        }
      }}
    />
  );
}
