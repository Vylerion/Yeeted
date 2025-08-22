import Link from 'next/link';
import { Car } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './theme-toggle';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Car className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">AutoVerse</span>
        </Link>
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-4 text-sm font-medium">
            <Link href="/#about" className="text-foreground/60 transition-colors hover:text-foreground/80">About</Link>
            <Link href="/#mission" className="text-foreground/60 transition-colors hover:text-foreground/80">Mission</Link>
            <Link href="/#services" className="text-foreground/60 transition-colors hover:text-foreground/80">Services</Link>
            <Link href="/#contact" className="text-foreground/60 transition-colors hover:text-foreground/80">Contact</Link>
          </nav>
          <div className="hidden md:block">
              <Button asChild>
                  <Link href="/experience">Join the Experience</Link>
              </Button>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
