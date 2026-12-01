"use client";
import Image from "next/image";
import { useState } from "react";

export function SafeImage({
  src,
  alt,
  fallback,
  className = "",
  sizes = "(max-width: 768px) 100vw, 450px",
}: {
  src: string;
  alt: string;
  fallback?: string;
  className?: string;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#03045e]/15 via-[#0077b6]/15 to-[#00b4d8]/20 font-heading text-2xl font-bold text-secondary">
        {fallback ?? alt.charAt(0)}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}