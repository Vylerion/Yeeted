"use client";

import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';

const themes = [
  { name: 'Default', primary: '224 65% 32%', background: '206 100% 97%' },
  { name: 'Slate', primary: '215 28% 27%', background: '210 40% 98%' },
  { name: 'Red', primary: '0 72% 51%', background: '0 100% 97%' },
  { name: 'Rose', primary: '347 84% 61%', background: '345 100% 97%' },
  { name: 'Orange', primary: '25 95% 53%', background: '20 100% 97%' },
  { name: 'Green', primary: '142 71% 45%', background: '143 85% 96%' },
  { name: 'Blue', primary: '217 91% 60%', background: '210 100% 97%' },
  { name: 'Yellow', primary: '48 96% 53%', background: '45 100% 97%' },
  { name: 'Violet', primary: '262 82% 57%', background: '260 100% 97%' },
  { name: 'Gray', primary: '220 9% 46%', background: '220 13% 94%' },
  { name: 'Neutral', primary: '0 0% 45%', background: '0 0% 96%' },
  { name: 'Stone', primary: '25 10% 45%', background: '20 15% 96%' },
  { name: 'Pink', primary: '336 84% 61%', background: '335 100% 97%' },
  { name: 'Lime', primary: '84 81% 44%', background: '90 100% 96%' },
  { name: 'Cyan', primary: '197 88% 48%', background: '195 100% 96%' },
  { name: 'Indigo', primary: '243 83% 60%', background: '240 100% 97%' },
];

export function ThemeCustomizer() {
  const { resolvedTheme } = useTheme();
  const [activeTheme, setActiveTheme] = useState(themes[0]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedThemeName = localStorage.getItem('autoverse-theme');
    const storedTheme = themes.find(t => t.name === storedThemeName) || themes[0];
    applyTheme(storedTheme);
  }, []);

  const applyTheme = (theme: typeof themes[0]) => {
    if (typeof window !== 'undefined' && resolvedTheme) {
        const root = document.documentElement;
        if (resolvedTheme === 'dark') {
            // In dark mode, we'll lower the lightness of the primary color
            const [h, s] = theme.primary.split(' ').map(parseFloat);
            root.style.setProperty('--primary', `${h} ${s}% 42%`);
            // Dark mode background is handled by globals.css, so we don't set it here
        } else {
            root.style.setProperty('--primary', theme.primary);
            root.style.setProperty('--background', theme.background);
        }
        localStorage.setItem('autoverse-theme', theme.name);
        setActiveTheme(theme);
    }
  };

  if (!mounted) return null; // Prevent hydration mismatch

  return (
    <div className="grid grid-cols-8 gap-2">
      {themes.map((theme) => {
        const isActive = activeTheme.name === theme.name;
        return (
          <button
            key={theme.name}
            onClick={() => applyTheme(theme)}
            className={cn(
              'h-8 w-8 rounded-full border-2 flex items-center justify-center',
              isActive ? 'border-foreground' : 'border-transparent'
            )}
            style={{ backgroundColor: `hsl(${theme.primary})` }}
            aria-label={`Select ${theme.name} theme`}
          >
            {isActive && <Check className="h-5 w-5 text-primary-foreground" />}
          </button>
        );
      })}
    </div>
  );
}
