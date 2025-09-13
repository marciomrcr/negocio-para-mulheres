"use client";

import { useEffect, useRef, useState } from "react";

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export function useInView({
  threshold = 0.1,
  rootMargin = "0px 0px -50px 0px",
  once = true,
}: UseInViewOptions = {}) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, rootMargin, once]);

  return { ref, isInView };
}

// Hook simplificado para animações de scroll
export function useScrollReveal(delay = 0) {
  const { ref, isInView } = useInView();

  useEffect(() => {
    if (isInView && ref.current) {
      const timer = setTimeout(() => {
        ref.current?.classList.add("revealed");
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [isInView, delay]);

  return ref;
}
