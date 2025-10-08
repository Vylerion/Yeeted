
"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Car, Building, User, Mail, Phone, Hash, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { AnimatedSection } from '@/components/animated-section';
import { Separator } from '@/components/ui/separator';

const dealerFormSchema = z.object({
  businessName: z.string().min(2, "Business name is required."),
  businessAddress: z.string().min(10, "A valid business address is required."),
  taxId: z.string().min(5, "A valid tax ID or registration number is required."),
  contactPerson: z.string().min(2, "Contact person's name is required."),
  contactEmail: z.string().email("Please enter a valid email."),
  contactPhone: z.string().min(10, "Please enter a valid phone number."),
  businessDescription: z.string().min(20, "Please provide a brief description of your business (min. 20 characters)."),
});

type DealerFormValues = z.infer<typeof dealerFormSchema>;

export default function DealerApplicationPage() {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<DealerFormValues>({
    resolver: zodResolver(dealerFormSchema),
    defaultValues: {
      businessName: "",
      businessAddress: "",
      taxId: "",
      contactPerson: "",
      contactEmail: "",
      contactPhone: "",
      businessDescription: "",
    },
  });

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
                        name="businessAddress"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2"><FileText className="w-4 h-4"/>Business Address</FormLabel>
                            <FormControl><Input placeholder="123 Main Street, Anytown, USA" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="taxId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2"><Hash className="w-4 h-4"/>Tax ID / Registration Number</FormLabel>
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
