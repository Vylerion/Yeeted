
"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowLeft, Car, ShieldCheck, Building, Bot, Loader2, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AnimatedSection } from '@/components/animated-section';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const supportedCountries = ['canada', 'china', 'france', 'germany', 'italy', 'japan', 'nigeria', 'south_africa', 'uk', 'usa'];

const vehicleDetailsSchema = z.object({
  make: z.string().min(2, "Make is required"),
  model: z.string().min(1, "Model is required"),
  year: z.coerce.number().min(1900).max(new Date().getFullYear() + 1),
  value: z.coerce.number().min(500, "Value must be at least 500"),
});

type VehicleDetailsValues = z.infer<typeof vehicleDetailsSchema>;

const mockQuotes = {
    usa: [
        { provider: 'State Farm', logo: 'state-farm.png', price: 120, coverage: 'Full' },
        { provider: 'Geico', logo: 'geico.png', price: 110, coverage: 'Full' },
        { provider: 'Progressive', logo: 'progressive.png', price: 115, coverage: 'Full' },
    ],
    uk: [
        { provider: 'Aviva', logo: 'aviva.png', price: 90, coverage: 'Comprehensive' },
        { provider: 'Direct Line', logo: 'direct-line.png', price: 85, coverage: 'Comprehensive' },
    ],
    default: [
        { provider: 'Global Insure', logo: 'global.png', price: 150, coverage: 'Standard' },
        { provider: 'Worldwide Assurance', logo: 'worldwide.png', price: 160, coverage: 'Standard' },
    ]
}

const currencyMap: { [key: string]: string } = {
    usa: '$',
    uk: '£',
    nigeria: '₦',
    south_africa: 'R',
    germany: '€',
    japan: '¥',
    canada: '$',
    italy: '€',
    china: '¥',
    france: '€',
};

type Quote = { provider: string; logo: string; price: number; coverage: string };

export default function InsurePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState<'location' | 'details' | 'quotes'>('location');
  const [country, setCountry] = useState('');
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<VehicleDetailsValues>({
    resolver: zodResolver(vehicleDetailsSchema),
  });
  
  const currencySymbol = currencyMap[country] || '$';

  const handleLocationSubmit = () => {
    if (!country) {
        toast({
            variant: 'destructive',
            title: 'No Country Selected',
            description: 'Please select a country to proceed.',
        });
      return;
    }
    if (supportedCountries.includes(country)) {
      setStep('details');
    } else {
      setStep('quotes'); // Go to quotes step to show unsupported message
    }
  };

  const onDetailsSubmit: SubmitHandler<VehicleDetailsValues> = (data) => {
    console.log(data);
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
        // @ts-ignore
        const countryQuotes = mockQuotes[country] || mockQuotes.default;
        setQuotes(countryQuotes);
        setStep('quotes');
        setIsLoading(false);
    }, 1500);
  };

  const renderStep = () => {
    switch (step) {
      case 'location':
        return (
          <AnimatedSection className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Where is your vehicle located?</CardTitle>
                <CardDescription>Select your country to get started.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <Label htmlFor="country-select" className="sr-only">Select Your Country</Label>
                 <Select value={country} onValueChange={setCountry}>
                    <SelectTrigger id="country-select">
                        <SelectValue placeholder="Select a country" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="usa">United States</SelectItem>
                        <SelectItem value="uk">United Kingdom</SelectItem>
                        <SelectItem value="canada">Canada</SelectItem>
                        <SelectItem value="germany">Germany</SelectItem>
                        <SelectItem value="france">France</SelectItem>
                        <SelectItem value="italy">Italy</SelectItem>
                        <SelectItem value="japan">Japan</SelectItem>
                        <SelectItem value="china">China</SelectItem>
                        <SelectItem value="nigeria">Nigeria</SelectItem>
                        <SelectItem value="south_africa">South Africa</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                </Select>
                <Button onClick={handleLocationSubmit} className="w-full">
                    <Search className="mr-2" /> Continue
                </Button>
              </CardContent>
            </Card>
          </AnimatedSection>
        );
      case 'details':
        return (
            <AnimatedSection className="max-w-2xl mx-auto">
                <Card>
                    <CardHeader>
                        <CardTitle>Tell us about your vehicle</CardTitle>
                        <CardDescription>Provide the details below for an accurate quote.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onDetailsSubmit)} className="space-y-6">
                                <FormField control={form.control} name="make" render={({ field }) => (
                                    <FormItem><FormLabel>Make</FormLabel><FormControl><Input placeholder="e.g., Tesla" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <FormField control={form.control} name="model" render={({ field }) => (
                                    <FormItem><FormLabel>Model</FormLabel><FormControl><Input placeholder="e.g., Model S" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="year" render={({ field }) => (
                                        <FormItem><FormLabel>Year</FormLabel><FormControl><Input type="number" placeholder="e.g., 2023" {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="value" render={({ field }) => (
                                        <FormItem><FormLabel>Estimated Value ({currencySymbol})</FormLabel><FormControl><Input type="number" placeholder="e.g., 50000" {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                </div>
                                <Button type="submit" className="w-full" disabled={isLoading}>
                                    {isLoading ? <Loader2 className="mr-2 animate-spin" /> : <Bot className="mr-2" />}
                                    Get AI-Powered Quotes
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </AnimatedSection>
        );
      case 'quotes':
        return (
            <AnimatedSection className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold tracking-tight">Your Insurance Quotes</h2>
                    <p className="mt-2 text-lg text-muted-foreground">
                        Here are the best options we found for you in {country.toUpperCase()}.
                    </p>
                </div>

                {!supportedCountries.includes(country) ? (
                    <Card className="text-center p-8">
                        <CardTitle className="text-2xl">Service Not Available</CardTitle>
                        <CardDescription className="mt-2">
                            We're sorry, but insurance services are not yet available in your country. We are working on expanding our services.
                        </CardDescription>
                        <Button className="mt-4" onClick={() => { setStep('location'); setCountry(''); }}>
                            Change Location
                        </Button>
                    </Card>
                ) : (
                    <div className="grid md:grid-cols-3 gap-8">
                        {quotes.map((quote) => (
                            <Card key={quote.provider} className="flex flex-col">
                                <CardHeader className="text-center">
                                    <Building className="mx-auto h-10 w-10 text-primary" />
                                    <CardTitle>{quote.provider}</CardTitle>
                                </CardHeader>
                                <CardContent className="flex-1 flex flex-col justify-between text-center">
                                    <div>
                                        <p className="text-4xl font-bold">{currencySymbol}{quote.price}<span className="text-base font-normal text-muted-foreground">/mo</span></p>
                                        <p className="text-muted-foreground mt-2">{quote.coverage} Coverage</p>
                                    </div>
                                    <Button className="mt-6 w-full">Select Plan</Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
                 <div className="text-center mt-8">
                    <Button variant="outline" onClick={() => { setStep('location'); setCountry(''); setQuotes([]); }}>Start Over</Button>
                 </div>
            </AnimatedSection>
        );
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
          {step === 'location' && (
            <AnimatedSection className="text-center mb-12">
                <div className="inline-block bg-primary/10 text-primary p-4 rounded-full mb-4">
                    <ShieldCheck className="w-10 h-10" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">Protect Your Vehicle</h1>
                <p className="mt-4 text-lg max-w-3xl mx-auto text-muted-foreground">
                    Get competitive insurance quotes from top providers in minutes. We'll help you find the best coverage at the right price, so you can drive with confidence.
                </p>
            </AnimatedSection>
          )}
          
          {renderStep()}
        </div>
      </main>
    </div>
  );
}
