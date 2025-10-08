"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Car, Banknote, User, Briefcase, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { AnimatedSection } from '@/components/animated-section';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';

const financeFormSchema = z.object({
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  address: z.string().min(5, { message: "Please enter a valid address." }),
  dateOfBirth: z.string().refine((dob) => new Date(dob).toString() !== 'Invalid Date', {
    message: 'Please enter a valid date of birth.',
  }),
  employer: z.string().min(2, { message: "Employer name is required." }),
  jobTitle: z.string().min(2, { message: "Job title is required." }),
  annualIncome: z.coerce.number().min(1, { message: "Please enter a valid annual income." }),
  loanAmount: z.coerce.number().min(1, { message: "Please enter a desired loan amount." }),
  downPayment: z.coerce.number().min(0, { message: "Down payment cannot be negative." }),
  creditCheckConsent: z.boolean().refine((val) => val === true, {
    message: "You must consent to a credit check to proceed.",
  }),
});

type FinanceFormValues = z.infer<typeof financeFormSchema>;

export default function FinancePage() {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<FinanceFormValues>({
    resolver: zodResolver(financeFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      dateOfBirth: "",
      employer: "",
      jobTitle: "",
      annualIncome: undefined,
      loanAmount: undefined,
      downPayment: undefined,
      creditCheckConsent: false,
    }
  });

  const onSubmit = (data: FinanceFormValues) => {
    console.log(data);
    toast({
      title: "Application Submitted!",
      description: "Thank you for your application. We will review your information and get back to you shortly.",
    });
    form.reset();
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
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">Financing Your Next Vehicle</h1>
            <p className="mt-4 text-lg max-w-3xl mx-auto text-muted-foreground">
              Get pre-approved for financing with our simple and secure online application. We work with a network of trusted lenders to find the best rates for you.
            </p>
          </AnimatedSection>
          
          <AnimatedSection>
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle>Finance Application</CardTitle>
                <CardDescription>Please fill out the form below to begin the pre-approval process.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    {/* Personal Information */}
                    <h3 className="text-lg font-semibold flex items-center gap-2"><User className="w-5 h-5"/> Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField control={form.control} name="fullName" render={({ field }) => (
                          <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="email" render={({ field }) => (
                          <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                          <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input type="tel" {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="dateOfBirth" render={({ field }) => (
                          <FormItem><FormLabel>Date of Birth</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                    </div>
                     <FormField control={form.control} name="address" render={({ field }) => (
                        <FormItem><FormLabel>Full Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />

                    <Separator />

                    {/* Employment Information */}
                    <h3 className="text-lg font-semibold flex items-center gap-2"><Briefcase className="w-5 h-5"/> Employment Information</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField control={form.control} name="employer" render={({ field }) => (
                          <FormItem><FormLabel>Employer</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={form.control} name="jobTitle" render={({ field }) => (
                          <FormItem><FormLabel>Job Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                    </div>
                    <FormField control={form.control} name="annualIncome" render={({ field }) => (
                        <FormItem><FormLabel>Annual Income (USD)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />

                    <Separator />
                    
                    {/* Loan Information */}
                    <h3 className="text-lg font-semibold flex items-center gap-2"><FileText className="w-5 h-5"/> Loan Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="loanAmount" render={({ field }) => (
                            <FormItem><FormLabel>Desired Loan Amount (USD)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="downPayment" render={({ field }) => (
                            <FormItem><FormLabel>Down Payment (USD)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>

                    <Separator />

                    {/* Consent */}
                    <FormField
                      control={form.control}
                      name="creditCheckConsent"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>
                              Consent to Credit Check
                            </FormLabel>
                            <FormMessage />
                            <p className="text-sm text-muted-foreground">
                              By checking this box, you authorize AutoVerse and its lending partners to perform a credit check to process your application.
                            </p>
                          </div>
                        </FormItem>
                      )}
                    />

                    <Button type="submit" size="lg" className="w-full md:w-auto">Submit Application</Button>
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
