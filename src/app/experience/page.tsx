import Link from 'next/link';
import { ArrowLeft, Car, ShieldCheck, Banknote, Tag, KeyRound, ArrowRightLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { ReactNode } from 'react';

const options = [
  {
    href: '/buy',
    icon: <Car className="w-10 h-10" />,
    title: 'Buy a Car',
    description: 'Browse our extensive inventory to find your next vehicle.',
  },
  {
    href: '#',
    icon: <Tag className="w-10 h-10" />,
    title: 'Sell Your Car',
    description: 'Get a fair and transparent offer for your car today.',
  },
  {
    href: '#',
    icon: <ArrowRightLeft className="w-10 h-10" />,
    title: 'Swap Your Car',
    description: 'Easily trade in your current vehicle for a new ride.',
  },
  {
    href: '#',
    icon: <Banknote className="w-10 h-10" />,
    title: 'Finance',
    description: 'Discover competitive financing solutions tailored for you.',
  },
  {
    href: '#',
    icon: <ShieldCheck className="w-10 h-10" />,
    title: 'Insure',
    description: 'Protect your vehicle with our reliable insurance options.',
  },
  {
    href: '#',
    icon: <KeyRound className="w-10 h-10" />,
    title: 'Rent / Lease',
    description: 'Flexible rental and leasing plans to fit your lifestyle.',
  },
];

export default function ExperiencePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Back to Home</span>
                </Link>
            </Button>
            <div className="flex-1 text-center">
                <Link href="/" className="flex items-center gap-2 justify-center">
                    <Car className="h-6 w-6 text-primary" />
                    <span className="font-bold text-lg">AutoVerse</span>
                </Link>
            </div>
            <div className="w-8"></div> {/* Spacer to balance header */}
        </div>
      </header>

      <main className="flex-1 py-12 md:py-20">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">Choose Your Experience</h1>
            <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
              Your automotive journey starts here. Select an option below to begin.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {options.map((option) => (
              <OptionCard key={option.title} {...option} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

function OptionCard({ href, icon, title, description }: { href: string; icon: ReactNode; title: string; description: string }) {
  return (
    <Link href={href} className="group block">
      <Card className="h-full flex flex-col text-center items-center p-6 transition-all duration-300 group-hover:shadow-xl group-hover:border-primary group-hover:-translate-y-2">
        <div className="text-primary mb-4">
          {icon}
        </div>
        <CardHeader className="p-0">
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="p-0 mt-2 flex-1">
          <CardDescription>{description}</CardDescription>
        </CardContent>
      </Card>
    </Link>
  );
}
