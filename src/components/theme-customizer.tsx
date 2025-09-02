"use client";

import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';

const themes = [
  { name: 'Default', primary: '224 65% 32%' },
  { name: 'Slate', primary: '215 28% 27%' },
  { name: 'Red', primary: '0 72% 51%' },
  { name: 'Rose', primary: '347 84% 61%' },
  { name: 'Orange', primary: '25 95% 53%' },
  { name: 'Green', primary: '142 71% 45%' },
  { name: 'Blue', primary: '217 91% 60%' },
  { name: 'Yellow', primary: '48 96% 53%' },
  { name: 'Violet', primary: '262 82% 57%' },
  { name: 'Gray', primary: '220 9% 46%' },
  { name: 'Neutral', primary: '0 0% 45%' },
  { name: 'Stone', primary: '25 10% 45%' },
  { name: 'Pink', primary: '336 84% 61%' },
  { name: 'Lime', primary: '84 81% 44%' },
  { name: 'Cyan', primary: '197 88% 48%' },
  { name: 'Indigo', primary: '243 83% 60%' },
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

const generateThemeColors = (primary: string) => {
    const [pH, pS, pL] = parseHsl(primary);
    
    const bH = pH;
    const bS = pS > 20 ? 100 : 40;
    const bL = 97;

    const baseSaturation = pS > 10 ? 10 : pS;
    const borderSaturation = pS > 10 ? 12 : pS + 2;

    const accentSaturation = pS > 10 ? Math.min(100, pS + 20) : 40;
    const accentLightness = 94;

    // Light theme
    const lightTheme = {
        '--background': `${bH} ${bS}% ${bL}%`,
        '--background-end': `${bH} ${bS}% ${bL - 5}%`,
        '--foreground': `0 0% 3.9%`,
        '--card': `0 0% 100%`,
        '--card-foreground': `0 0% 3.9%`,
        '--popover': `0 0% 100%`,
        '--popover-foreground': `0 0% 3.9%`,
        '--primary': `${pH} ${pS}% ${pL}%`,
        '--primary-foreground': pL > 40 ? `0 0% 10%` : `0 0% 100%`,
        '--secondary': `${bH} ${Math.max(0, bS - 10)}% ${Math.max(0, bL - 2)}%`,
        '--secondary-foreground': `0 0% 9%`,
        '--muted': `${bH} ${Math.max(0, bS - 10)}% ${Math.max(0, bL - 2)}%`,
        '--muted-foreground': `0 0% 45.1%`,
        '--accent': `${bH} ${accentSaturation}% ${accentLightness}%`,
        '--accent-foreground': `0 0% 9%`,
        '--border': `${bH} ${baseSaturation}% ${Math.max(0, bL - 7)}%`,
        '--input': `${bH} ${baseSaturation}% ${Math.max(0, bL - 7)}%`,
        '--ring': `${pH} ${pS}% ${pL}%`,
    };

    // Dark theme
    const darkTheme = {
        '--background': `${bH} ${baseSaturation}% 4.9%`,
        '--background-end': `${bH} ${baseSaturation}% ${4.9 - 2}%`,
        '--foreground': `210 40% 98%`,
        '--card': `${bH} ${baseSaturation}% 4.9%`,
        '--card-foreground': `210 40% 98%`,
        '--popover': `${bH} ${baseSaturation}% 4.9%`,
        '--popover-foreground': `210 40% 98%`,
        '--primary': `${pH} ${pS}% ${Math.max(20, pL - 10)}%`, // Darker primary
        '--primary-foreground': pL > 40 ? `0 0% 10%` : `0 0% 100%`,
        '--secondary': `${bH} ${baseSaturation}% 12.5%`,
        '--secondary-foreground': `210 40% 98%`,
        '--muted': `${bH} ${baseSaturation}% 12.5%`,
        '--muted-foreground': `215 20.2% 65.1%`,
        '--accent': `${bH} ${baseSaturation}% 12.5%`,
        '--accent-foreground': `210 40% 98%`,
        '--border': `${bH} ${borderSaturation}% 17.5%`,
        '--input': `${bH} ${borderSaturation}% 17.5%`,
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
        const { lightTheme, darkTheme } = generateThemeColors(theme.primary);
        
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
