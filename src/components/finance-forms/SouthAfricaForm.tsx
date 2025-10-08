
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

const formSchema = z.object({
  fullName: z.string().min(2),
  idNumber: z.string().length(13),
  email: z.string().email(),
  income: z.coerce.number().min(1),
  loanAmount: z.coerce.number().min(1),
  consent: z.boolean().refine(val => val === true),
});

type FormValues = z.infer<typeof formSchema>;

export function SouthAfricaForm() {
  const { toast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { fullName: "", idNumber: "", email: "", income: undefined, loanAmount: undefined, consent: false }
  });

  const onSubmit = (data: FormValues) => {
    console.log(data);
    toast({ title: "Application Submitted!" });
    form.reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Finance Application (South Africa)</CardTitle>
        <CardDescription>Please fill out the form.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="idNumber" render={({ field }) => (<FormItem><FormLabel>South African ID Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="income" render={({ field }) => (<FormItem><FormLabel>Monthly Income (ZAR)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="loanAmount" render={({ field }) => (<FormItem><FormLabel>Loan Amount (ZAR)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="consent" render={({ field }) => (
                <FormItem className="flex items-center space-x-2">
                  <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <FormLabel>I consent to a credit check.</FormLabel>
                </FormItem>
            )} />
            <Button type="submit">Submit Application</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
