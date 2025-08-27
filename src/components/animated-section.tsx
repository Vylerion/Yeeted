"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState, type ElementType, type HTMLAttributes } from "react";

interface AnimatedSectionProps extends HTMLAttributes<HTMLElement> {
    as?: ElementType;
}

export function AnimatedSection({ as: Comp = 'div', className, ...props }: AnimatedSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <Comp
      ref={ref}
      className={cn(
        className,
        'transition-all duration-1000 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      {...props}
    />
  );
}
