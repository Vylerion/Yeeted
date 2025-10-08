
"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Car, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AnimatedSection } from '@/components/animated-section';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import { DealerApplicationForm } from '@/components/dealer-application-form';

const countries = [
    { value: 'canada', label: 'Canada' },
    { value: 'china', label: 'China' },
    { value: 'france', label: 'France' },
    { value: 'germany', label: 'Germany' },
    { value: 'italy', label: 'Italy' },
    { value: 'japan', label: 'Japan' },
    { value: 'nigeria', label: 'Nigeria' },
    { value: 'south_africa', label: 'South Africa' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'usa', label: 'United States' },
];

export default function DealerPage() {
  const router = useRouter();
  const [selectedCountry, setSelectedCountry] = useState('usa');

  const renderFormByCountry = () => {
    // This structure allows for country-specific forms to be added easily.
    // For now, we use the default form for all.
    switch (selectedCountry) {
      case 'usa':
        return <DealerApplicationForm country={selectedCountry} />;
      case 'uk':
        return <DealerApplicationForm country={selectedCountry} />;
      case 'canada':
        return <DealerApplicationForm country={selectedCountry} />;
      default:
        return <DealerApplicationForm country={selectedCountry} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/profile">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Back to Profile</span>
                </Link>
            </Button>
            <div className="flex-1 text-center">
                <Link href="/" className="flex items-center gap-2 justify-center">
                    <Car className="h-6 w-6 text-primary" />
                    <span className="font-bold text-lg">AutoVerse</span>
                </Link>
            </div>
            <div className="w-8"></div> {/* Spacer */}
        </div>
      </header>

      <main className="flex-1 py-12 md:py-20">
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary p-4 rounded-full mb-4">
              <Building className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">Dealer Application</h1>
            <p className="mt-4 text-lg max-w-3xl mx-auto text-muted-foreground">
              Join our network of trusted dealers. Fill out the form below to start the process.
            </p>
          </AnimatedSection>
          
          <AnimatedSection className="max-w-4xl mx-auto">
             <div className="mb-8">
                <Label htmlFor="country-select" className="text-lg font-semibold">Select Your Country</Label>
                <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                    <SelectTrigger id="country-select" className="mt-2">
                        <SelectValue placeholder="Select a country" />
                    </SelectTrigger>
                    <SelectContent>
                        {countries.map(country => (
                            <SelectItem key={country.value} value={country.value}>{country.label}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
             </div>
             {renderFormByCountry()}
          </AnimatedSection>
        </div>
      </main>
    </div>
  );
}
