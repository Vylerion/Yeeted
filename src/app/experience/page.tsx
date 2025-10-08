
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Car, ShieldCheck, Banknote, Tag, KeyRound, ArrowRightLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ReactNode } from 'react';
import { AnimatedSection } from '@/components/animated-section';

const options = [
  {
    href: '/buy',
    icon: <Car className="w-10 h-10" />,
    title: 'Buy a Car',
    description: 'Browse our extensive inventory to find your next vehicle. From luxury sedans to rugged trucks, we have something for every taste and budget. Our user-friendly search filters make it easy to find exactly what you\'re looking for.',
    imageSrc: '/images/car-dealership.jpg',
    imageHint: 'car dealership',
  },
  {
    href: '/sell',
    icon: <Tag className="w-10 h-10" />,
    title: 'Sell Your Car',
    description: 'Get a fair, transparent, and instant offer for your car. Our hassle-free process ensures you get the best value for your vehicle without the stress of private sales. We handle all the paperwork for a seamless experience.',
    imageSrc: '/images/car-keys.jpg',
    imageHint: 'car keys sale',
  },
  {
    href: '#',
    icon: <ArrowRightLeft className="w-10 h-10" />,
    title: 'Swap Your Car',
    description: 'Easily trade in your current vehicle for a new ride. We offer competitive trade-in values to make upgrading to your next car more affordable than ever. Explore our inventory and see how much you can save.',
    imageSrc: '/images/car-trade.jpg',
    imageHint: 'car trade',
  },
  {
    href: '/finance',
    icon: <Banknote className="w-10 h-10" />,
    title: 'Finance',
    description: 'Discover competitive financing solutions tailored for you. Our team of experts works with multiple lenders to secure the best rates and terms, regardless of your credit history. Get pre-approved in minutes.',
    imageSrc: '/images/car-finance.jpg',
    imageHint: 'car finance',
  },
  {
    href: '/insure',
    icon: <ShieldCheck className="w-10 h-10" />,
    title: 'Insure',
    description: 'Protect your vehicle with our reliable insurance options. We partner with top insurance providers to offer comprehensive coverage that gives you peace of mind on the road. Get a quote and compare plans easily.',
    imageSrc: '/images/car-insurance.jpg',
    imageHint: 'car insurance',
  },
  {
    href: '#',
    icon: <KeyRound className="w-10 h-10" />,
    title: 'Rent / Lease',
    description: 'Flexible rental and leasing plans to fit your lifestyle. Whether you need a car for a weekend getaway or a long-term lease, we have a variety of options to suit your needs and budget. Drive a new car without the commitment.',
    imageSrc: '/images/car-rental.jpg',
    imageHint: 'car rental',
  },
];

export default function ExperiencePage() {
  const router = useRouter();
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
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
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary animate-fade-in-down">Our Services</h1>
            <p className="mt-4 text-lg max-w-3xl mx-auto text-muted-foreground animate-fade-in-up">
              Your automotive journey starts here. Explore our comprehensive services designed to meet all your needs.
            </p>
          </div>
          <div className="space-y-16">
            {options.map((option, index) => (
              <ServiceSection key={option.title} {...option} reverse={index % 2 !== 0} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

function ServiceSection({ href, icon, title, description, imageSrc, imageHint, reverse }: { href: string; icon: ReactNode; title: string; description: string; imageSrc: string; imageHint: string; reverse?: boolean }) {
  return (
    <AnimatedSection as="section" className="grid md:grid-cols-2 gap-12 items-center group">
      <div className={`relative h-80 rounded-lg overflow-hidden shadow-xl transition-transform duration-500 group-hover:scale-105 ${reverse ? 'md:order-last' : ''}`}>
        <Image
          src={imageSrc}
          alt={title}
          data-ai-hint={imageHint}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="flex flex-col items-start text-left">
        <div className="text-primary mb-4 p-3 bg-primary/10 rounded-full transition-transform duration-500 group-hover:scale-110">
          {icon}
        </div>
        <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
        <p className="mt-4 text-lg text-muted-foreground">{description}</p>
        <Button asChild className="mt-6 transition-transform duration-300 hover:scale-105">
          <Link href={href}>
            Learn More
          </Link>
        </Button>
      </div>
    </AnimatedSection>
  );
}
