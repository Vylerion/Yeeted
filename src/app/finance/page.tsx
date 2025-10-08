
"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowLeft, Car, Banknote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AnimatedSection } from '@/components/animated-section';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

import { UsaForm } from '@/components/finance-forms/UsaForm';
import { UkForm } from '@/components/finance-forms/UkForm';
import { NigeriaForm } from '@/components/finance-forms/NigeriaForm';
import { SouthAfricaForm } from '@/components/finance-forms/SouthAfricaForm';
import { GermanyForm } from '@/components/finance-forms/GermanyForm';
import { JapanForm } from '@/components/finance-forms/JapanForm';
import { CanadaForm } from '@/components/finance-forms/CanadaForm';
import { ItalyForm } from '@/components/finance-forms/ItalyForm';
import { ChinaForm } from '@/components/finance-forms/ChinaForm';
import { FranceForm } from '@/components/finance-forms/FranceForm';

const countries = [
  { value: 'usa', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'nigeria', label: 'Nigeria' },
  { value: 'south_africa', label: 'South Africa' },
  { value: 'germany', label: 'Germany' },
  { value: 'japan', label: 'Japan' },
  { value: 'canada', label: 'Canada' },
  { value: 'italy', label: 'Italy' },
  { value: 'china', label: 'China' },
  { value: 'france', label: 'France' },
];

export default function FinancePage() {
  const router = useRouter();
  const [selectedCountry, setSelectedCountry] = useState('usa');

  const renderFormByCountry = () => {
    switch (selectedCountry) {
      case 'usa':
        return <UsaForm />;
      case 'uk':
        return <UkForm />;
      case 'nigeria':
        return <NigeriaForm />;
      case 'south_africa':
        return <SouthAfricaForm />;
      case 'germany':
        return <GermanyForm />;
      case 'japan':
        return <JapanForm />;
      case 'canada':
        return <CanadaForm />;
      case 'italy':
        return <ItalyForm />;
      case 'china':
        return <ChinaForm />;
      case 'france':
        return <FranceForm />;
      default:
        return <p>Please select a country to begin.</p>;
    }
  };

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
            <div className="w-8"></div> {/* Spacer */}
        </div>
      </header>

      <main className="flex-1 py-12 md:py-20">
        <div className="container px-4">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-block bg-primary/10 text-primary p-4 rounded-full mb-4">
              <Banknote className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">Welcome to AutoVerse Financing</h1>
            <p className="mt-4 text-lg max-w-3xl mx-auto text-muted-foreground">
              Your journey to owning your dream car starts here. Get pre-approved for financing with our simple and secure online application. We work with a network of trusted lenders to find the best rates for you, no matter where you are in the world.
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
