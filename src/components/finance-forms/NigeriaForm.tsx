
"use client";

import { useToast } from '@/hooks/use-toast';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { User, Briefcase, FileText } from 'lucide-react';
import Link from 'next/link';

const nigeriaFinanceFormSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  address: z.string().min(5),
  bvn: z.string().length(11, { message: "BVN must be 11 digits."}),
  nin: z.string().length(11, { message: "NIN must be 11 digits."}),
  tin: z.string().length(11, { message: "TIN must be 11 digits." }),
  employer: z.string().min(2),
  annualIncome: z.coerce.number().min(1),
  loanAmount: z.coerce.number().min(1),
  consent: z.boolean().refine(val => val === true),
});

type NigeriaFinanceFormValues = z.infer<typeof nigeriaFinanceFormSchema>;

export function NigeriaForm() {
  const { toast } = useToast();
  const form = useForm<NigeriaFinanceFormValues>({
    resolver: zodResolver(nigeriaFinanceFormSchema),
    defaultValues: { fullName: "", email: "", phone: "", address: "", bvn: "", nin: "", tin: "", employer: "", annualIncome: undefined, loanAmount: undefined, consent: false }
  });

  const onSubmit = (data: NigeriaFinanceFormValues) => {
    console.log(data);
    toast({ title: "Application Submitted!", description: "Thank you!" });
    form.reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Finance Application (Nigeria)</CardTitle>
        <CardDescription>Complete the form for pre-approval.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <h3 className="text-lg font-semibold flex items-center gap-2"><User className="w-5 h-5"/> Personal Info</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="phone" render={({ field }) => (<FormItem><FormLabel>Phone</FormLabel><FormControl><Input type="tel" {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="bvn" render={({ field }) => (<FormItem><FormLabel>Bank Verification Number (BVN)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="nin" render={({ field }) => (<FormItem><FormLabel>National Identification Number (NIN)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="tin" render={({ field }) => (<FormItem><FormLabel>Tax Identification Number (TIN)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>
             <FormField control={form.control} name="address" render={({ field }) => (<FormItem><FormLabel>Home Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <Separator />
            <h3 className="text-lg font-semibold flex items-center gap-2"><Briefcase className="w-5 h-5"/> Employment</h3>
            <FormField control={form.control} name="employer" render={({ field }) => (<FormItem><FormLabel>Employer</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="annualIncome" render={({ field }) => (<FormItem><FormLabel>Annual Income (NGN)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <Separator />
            <h3 className="text-lg font-semibold flex items-center gap-2"><FileText className="w-5 h-5"/> Loan Details</h3>
            <FormField control={form.control} name="loanAmount" render={({ field }) => (<FormItem><FormLabel>Loan Amount (NGN)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <Separator />
            <FormField control={form.control} name="consent" render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow">
                  <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <div>
                    <FormLabel>Consent & Policies</FormLabel>
                    <FormMessage />
                    <p className="text-sm text-muted-foreground">
                        By checking this box, you authorize a credit check and agree to our{' '}
                        <Link href="/terms" className="underline hover:text-primary">Terms of Service</Link> and{' '}
                        <Link href="/privacy" className="underline hover:text-primary">Privacy Policy</Link>.
                    </p>
                  </div>
                </FormItem>
            )} />
            <Button type="submit" size="lg">Submit</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
