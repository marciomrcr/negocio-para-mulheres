"use client";

import { useEffect, useState } from "react";

export default function AnimationInit() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Animações agora são puramente CSS, sem necessidade de JavaScript
  }, []);

  // Só renderizar após montagem no cliente
  if (!mounted) return null;

  return null;
}
