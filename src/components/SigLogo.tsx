import React from "react";

interface SigLogoProps {
  className?: string;
}

/**
 * Renders the exact official SIG photo logo as requested by the user.
 */
export function SigLogo({ className = "w-12 h-12" }: SigLogoProps) {
  return (
    <img
      src="/logo.png"
      alt="SIG Logo Oficial"
      className={`object-contain rounded-xl shadow-sm bg-white select-none flex-shrink-0 ${className}`}
      referrerPolicy="no-referrer"
    />
  );
}

