
"use client";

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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { User, Briefcase, FileText } from 'lucide-react';
import Link from 'next/link';

const usaFinanceFormSchema = z.object({
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  address: z.string().min(5, { message: "Please enter a valid address." }),
  dateOfBirth: z.string().refine((dob) => new Date(dob).toString() !== 'Invalid Date', {
    message: 'Please enter a valid date of birth.',
  }),
  ssn: z.string().regex(/^\d{3}-\d{2}-\d{4}$/, { message: "Please enter a valid SSN (XXX-XX-XXXX)."}),
  employer: z.string().min(2, { message: "Employer name is required." }),
  jobTitle: z.string().min(2, { message: "Job title is required." }),
  annualIncome: z.coerce.number().min(1, { message: "Please enter a valid annual income." }),
  loanAmount: z.coerce.number().min(1, { message: "Please enter a desired loan amount." }),
  downPayment: z.coerce.number().min(0, { message: "Down payment cannot be negative." }),
  creditCheckConsent: z.boolean().refine((val) => val === true, {
    message: "You must consent to a credit check to proceed.",
  }),
});

type UsaFinanceFormValues = z.infer<typeof usaFinanceFormSchema>;

export function UsaForm() {
  const { toast } = useToast();

  const form = useForm<UsaFinanceFormValues>({
    resolver: zodResolver(usaFinanceFormSchema),
    defaultValues: {
        fullName: "",
        email: "",
        phone: "",
        address: "",
        dateOfBirth: "",
        ssn: "",
        employer: "",
        jobTitle: "",
        annualIncome: undefined,
        loanAmount: undefined,
        downPayment: undefined,
        creditCheckConsent: false,
    }
  });

  const onSubmit = (data: UsaFinanceFormValues) => {
    console.log(data);
    toast({
      title: "Application Submitted!",
      description: "Thank you for your application. We will review your information and get back to you shortly.",
    });
    form.reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Finance Application (USA)</CardTitle>
        <CardDescription>Please fill out the form below to begin the pre-approval process.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
               <FormField control={form.control} name="ssn" render={({ field }) => (
                  <FormItem><FormLabel>Social Security Number (SSN)</FormLabel><FormControl><Input placeholder="XXX-XX-XXXX" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
            </div>
             <FormField control={form.control} name="address" render={({ field }) => (
                <FormItem><FormLabel>Full Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <Separator />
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
            <FormField
              control={form.control}
              name="creditCheckConsent"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>Consent to Credit Check & Policies</FormLabel>
                    <FormMessage />
                    <p className="text-sm text-muted-foreground">
                      By checking this box, you authorize a credit check and agree to our{' '}
                      <Link href="/terms" className="underline hover:text-primary">Terms of Service</Link> and{' '}
                      <Link href="/privacy" className="underline hover:text-primary">Privacy Policy</Link>.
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
  );
}
