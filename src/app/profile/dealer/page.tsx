
"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Car, Building, User, Mail, Phone, Hash, FileText, Map } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { AnimatedSection } from '@/components/animated-section';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';

const dealerFormSchema = z.object({
  businessName: z.string().min(2, "Business name is required."),
  country: z.string({ required_error: "Please select a country."}),
  businessAddress: z.string().min(10, "A valid business address is required."),
  taxId: z.string().min(5, "A valid tax ID or registration number is required."),
  contactPerson: z.string().min(2, "Contact person's name is required."),
  contactEmail: z.string().email("Please enter a valid email."),
  contactPhone: z.string().min(10, "Please enter a valid phone number."),
  businessDescription: z.string().min(20, "Please provide a brief description of your business (min. 20 characters)."),
});

type DealerFormValues = z.infer<typeof dealerFormSchema>;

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

const countrySpecifics: Record<string, { addressPlaceholder: string, taxIdLabel: string }> = {
    usa: { addressPlaceholder: "123 Main Street, Anytown, USA 12345", taxIdLabel: "EIN / SSN" },
    uk: { addressPlaceholder: "123 High Street, London, SW1A 0AA", taxIdLabel: "VAT / UTR Number" },
    canada: { addressPlaceholder: "123 Yonge Street, Toronto, ON M5B 2H1", taxIdLabel: "Business Number (BN)" },
    default: { addressPlaceholder: "Enter your full business address", taxIdLabel: "Tax ID / Registration Number" }
};


export default function DealerApplicationPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [selectedCountry, setSelectedCountry] = useState('usa');
  
  const specifics = countrySpecifics[selectedCountry] || countrySpecifics.default;

  const form = useForm<DealerFormValues>({
    resolver: zodResolver(dealerFormSchema),
    defaultValues: {
      businessName: "",
      country: "usa",
      businessAddress: "",
      taxId: "",
      contactPerson: "",
      contactEmail: "",
      contactPhone: "",
      businessDescription: "",
    },
  });
  
  const handleCountryChange = (value: string) => {
    setSelectedCountry(value);
    form.setValue('country', value);
  };

  const onSubmit = (data: DealerFormValues) => {
    console.log("Dealer Application Submitted:", data);
    toast({
      title: "Application Sent!",
      description: "Thank you for applying. We will review your submission and get back to you soon.",
    });
    form.reset();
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
          
          <AnimatedSection>
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle>Business Information</CardTitle>
                <CardDescription>Provide details about your dealership.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                     <FormField
                        control={form.control}
                        name="businessName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2"><Building className="w-4 h-4"/>Business Name</FormLabel>
                            <FormControl><Input placeholder="e.g., Prestige Auto Group" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       <FormField
                          control={form.control}
                          name="country"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="flex items-center gap-2"><Map className="w-4 h-4"/>Country</FormLabel>
                               <Select onValueChange={handleCountryChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select the country of operation" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {countries.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      <FormField
                        control={form.control}
                        name="businessAddress"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2"><FileText className="w-4 h-4"/>Business Address</FormLabel>
                            <FormControl><Input placeholder={specifics.addressPlaceholder} {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="taxId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2"><Hash className="w-4 h-4"/>{specifics.taxIdLabel}</FormLabel>
                            <FormControl><Input placeholder="Enter your business identifier" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <Separator />
                      
                      <h3 className="text-lg font-semibold">Contact Person</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <FormField
                            control={form.control}
                            name="contactPerson"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel className="flex items-center gap-2"><User className="w-4 h-4"/>Full Name</FormLabel>
                                <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="contactEmail"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel className="flex items-center gap-2"><Mail className="w-4 h-4"/>Email</FormLabel>
                                <FormControl><Input type="email" placeholder="john.doe@example.com" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="contactPhone"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel className="flex items-center gap-2"><Phone className="w-4 h-4"/>Phone</FormLabel>
                                <FormControl><Input type="tel" placeholder="(555) 123-4567" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                      </div>

                       <FormField
                            control={form.control}
                            name="businessDescription"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel className="flex items-center gap-2"><FileText className="w-4 h-4"/>Business Description</FormLabel>
                                <FormControl><Textarea placeholder="Tell us about your dealership, the types of cars you sell, and your business philosophy." {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />

                    <Button type="submit" size="lg">Submit Application</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </main>
    </div>
  );
}
