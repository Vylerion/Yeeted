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

type Theme = typeof themes[0];

const setCssVariables = (theme: { [key: string]: string }) => {
  const root = document.documentElement;
  Object.entries(theme).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
};

const parseHsl = (hsl: string): [number, number, number] => {
  return hsl.split(' ').map(parseFloat) as [number, number, number];
}

const generateThemeColors = (primary: string, background: string) => {
    const [pH, pS, pL] = parseHsl(primary);
    const [bH, bS, bL] = parseHsl(background);
    
    // Light theme
    const lightTheme = {
        '--background': `${bH} ${bS}% ${bL}%`,
        '--foreground': `0 0% 3.9%`,
        '--card': `0 0% 100%`,
        '--card-foreground': `0 0% 3.9%`,
        '--popover': `0 0% 100%`,
        '--popover-foreground': `0 0% 3.9%`,
        '--primary': `${pH} ${pS}% ${pL}%`,
        '--primary-foreground': `0 0% 100%`,
        '--secondary': `${bH} ${Math.max(0, bS - 10)}% ${Math.max(0, bL - 2)}%`,
        '--secondary-foreground': `0 0% 9%`,
        '--muted': `${bH} ${Math.max(0, bS - 10)}% ${Math.max(0, bL - 2)}%`,
        '--muted-foreground': `0 0% 45.1%`,
        '--accent': `${bH} ${Math.max(0, bS - 10)}% ${Math.max(0, bL - 2)}%`,
        '--accent-foreground': `0 0% 9%`,
        '--border': `${bH} ${Math.max(0, bS - 5)}% ${Math.max(0, bL - 7)}%`,
        '--input': `${bH} ${Math.max(0, bS - 5)}% ${Math.max(0, bL - 7)}%`,
        '--ring': `${pH} ${pS}% ${pL}%`,
    };

    // Dark theme
    const darkTheme = {
        '--background': `222.2 84% 4.9%`,
        '--foreground': `210 40% 98%`,
        '--card': `222.2 84% 4.9%`,
        '--card-foreground': `210 40% 98%`,
        '--popover': `222.2 84% 4.9%`,
        '--popover-foreground': `210 40% 98%`,
        '--primary': `${pH} ${pS}% ${Math.max(20, pL - 10)}%`, // Darker primary
        '--primary-foreground': `0 0% 100%`,
        '--secondary': `217.2 32.6% 17.5%`,
        '--secondary-foreground': `210 40% 98%`,
        '--muted': `217.2 32.6% 17.5%`,
        '--muted-foreground': `215 20.2% 65.1%`,
        '--accent': `217.2 32.6% 17.5%`,
        '--accent-foreground': `210 40% 98%`,
        '--border': `217.2 32.6% 17.5%`,
        '--input': `217.2 32.6% 17.5%`,
        '--ring': `${pH} ${pS}% ${Math.max(20, pL - 10)}%`,
    };

    return { lightTheme, darkTheme };
};


export function ThemeCustomizer() {
  const { resolvedTheme } = useTheme();
  const [activeTheme, setActiveTheme] = useState(themes[0]);
  const [mounted, setMounted] = useState(false);

  const applyTheme = (theme: Theme) => {
    if (typeof window !== 'undefined' && resolvedTheme) {
        const { lightTheme, darkTheme } = generateThemeColors(theme.primary, theme.background);
        
        if (resolvedTheme === 'dark') {
            setCssVariables(darkTheme);
        } else {
            setCssVariables(lightTheme);
        }

        localStorage.setItem('autoverse-theme', theme.name);
        setActiveTheme(theme);
    }
  };
  
  useEffect(() => {
    setMounted(true);
    const storedThemeName = localStorage.getItem('autoverse-theme');
    const storedTheme = themes.find(t => t.name === storedThemeName) || themes[0];
    applyTheme(storedTheme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedTheme]);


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
