"use client";

import { SparklesIcon } from "lucide-react";

export function MouseTrail() {
  return (
    <div className="fixed top-4 right-4 z-50 pointer-events-none">
      <SparklesIcon className="w-6 h-6 text-yellow-400 animate-pulse" />
    </div>
  );
}
