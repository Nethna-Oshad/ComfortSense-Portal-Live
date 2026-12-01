"use client";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/data/content";

export function BrandLogo({ inverted = false }: { inverted?: boolean }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="inline-flex items-center">
      {!failed ? (
        <span
          className={`inline-flex items-center overflow-hidden rounded-xl bg-white px-2.5 py-1 shadow-xs ${
            inverted ? "ring-1 ring-white/20" : "ring-1 ring-border"
          }`}
        >
          <Image
            src={site.logo}
            alt={`${site.name} logo`}
            width={160}
            height={44}
            priority
            className="h-9 w-auto object-contain sm:h-10"
            onError={() => setFailed(true)}
          />
        </span>
      ) : (
        <span className="flex items-center gap-2.5">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-heading text-sm font-bold tracking-tight text-white ${
              inverted
                ? "border-white/20 bg-white/10"
                : "border-border bg-gradient-to-br from-[#03045e] to-[#0077b6]"
            }`}
          >
            CS
          </span>
          <span
            className={`font-heading text-lg font-bold tracking-tight ${
              inverted ? "text-white" : "text-primary"
            }`}
          >
            {site.name}
          </span>
        </span>
      )}
    </span>
  );
}