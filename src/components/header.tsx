"use client";

import Link from 'next/link';
import { Car, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './theme-toggle';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Menu } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useState } from 'react';

// This is a mock user. In a real app, you'd get this from your auth state.
const mockUser = {
  email: 'demo@example.com',
  photoURL: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  displayName: 'Demo User',
};


export function Header() {
  const [user, setUser] = useState<typeof mockUser | null>(mockUser); // Set to mockUser to show logged in state, null for logged out
  
  const logOut = () => {
      setUser(null);
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Car className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">AutoVerse</span>
        </Link>
        <div className="flex items-center gap-2">
          <nav className="hidden md:flex items-center gap-4 text-sm font-medium">
            <Link href="/#about" className="text-foreground/60 transition-colors hover:text-foreground/80">About</Link>
            <Link href="/experience" className="text-foreground/60 transition-colors hover:text-foreground/80">Services</Link>
            <Link href="/#featured" className="text-foreground/60 transition-colors hover:text-foreground/80">Featured</Link>
            <Link href="/#testimonials" className="text-foreground/60 transition-colors hover:text-foreground/80">Testimonials</Link>
            <Link href="/#contact" className="text-foreground/60 transition-colors hover:text-foreground/80">Contact</Link>
          </nav>
          
          {user ? (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? user.email ?? ''} />
                            <AvatarFallback>{user.email?.[0].toUpperCase()}</AvatarFallback>
                        </Avatar>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild><Link href="/profile">Profile</Link></DropdownMenuItem>
                    <DropdownMenuItem asChild><Link href="/profile/settings">Settings</Link></DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logOut}>Log Out</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden md:block">
                <Button asChild>
                    <Link href="/auth">Join the Experience</Link>
                </Button>
            </div>
          )}

          <ThemeToggle />
          
          <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild><Link href="/#about">About</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/experience">Services</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/#featured">Featured</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/#testimonials">Testimonials</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/#contact">Contact</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                {user ? (
                  <>
                     <DropdownMenuItem asChild><Link href="/profile">Profile</Link></DropdownMenuItem>
                     <DropdownMenuItem onClick={logOut}>Log Out</DropdownMenuItem>
                  </>
                ) : (
                  <DropdownMenuItem asChild><Link href="/auth">Join the Experience</Link></DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
