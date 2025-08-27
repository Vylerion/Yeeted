import Link from 'next/link';
import { Car } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Link href="/" className="flex items-center gap-2">
            <Car className="h-6 w-6 text-primary" />
            <p className="text-center text-sm leading-loose md:text-left font-bold">AutoVerse</p>
          </Link>
          <p className="text-center text-sm text-muted-foreground">&copy; {new Date().getFullYear()} AutoVerse. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium flex-wrap justify-center">
          <Link href="/#about" className="text-muted-foreground transition-colors hover:text-foreground">About</Link>
          <Link href="/#mission" className="text-muted-foreground transition-colors hover:text-foreground">Mission</Link>
          <Link href="/experience" className="text-muted-foreground transition-colors hover:text-foreground">Services</Link>
          <Link href="/#featured" className="text-muted-foreground transition-colors hover:text-foreground">Featured</Link>
          <Link href="/#why-us" className="text-muted-foreground transition-colors hover:text-foreground">Why Us</Link>
          <Link href="/#testimonials" className="text-muted-foreground transition-colors hover:text-foreground">Testimonials</Link>
          <Link href="/#contact" className="text-muted-foreground transition-colors hover:text-foreground">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
