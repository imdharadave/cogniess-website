"use client";

import Image from "next/image";

export default function Logo({ className = "", showWordmark = true }) {
  return (
    <span
      className={`inline-flex items-center ${showWordmark ? "w-[9.5rem] sm:w-[10.75rem]" : "w-9"} ${className}`}
    >
      <Image
        src="/cogneiss-logo.png"
        alt="Cogneiss"
        width={1200}
        height={221}
        priority
        sizes={showWordmark ? "(min-width: 640px) 172px, 152px" : "36px"}
        className="h-auto w-full object-contain"
      />
    </span>
  );
}
