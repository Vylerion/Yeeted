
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
import Link from 'next/link';

const formSchema = z.object({
  fullName: z.string().min(2),
  address: z.string().min(5),
  email: z.string().email(),
  schufaConsent: z.boolean().refine(val => val === true),
  income: z.coerce.number().min(1),
  loanAmount: z.coerce.number().min(1),
});

type FormValues = z.infer<typeof formSchema>;

export function GermanyForm() {
  const { toast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { fullName: "", address: "", email: "", schufaConsent: false, income: undefined, loanAmount: undefined }
  });

  const onSubmit = (data: FormValues) => {
    console.log(data);
    toast({ title: "Antrag eingereicht!" });
    form.reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Finanzierungsantrag (Deutschland)</CardTitle>
        <CardDescription>Bitte füllen Sie das Formular aus.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>Vollständiger Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="address" render={({ field }) => (<FormItem><FormLabel>Adresse</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="income" render={({ field }) => (<FormItem><FormLabel>Monatliches Einkommen (EUR)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="loanAmount" render={({ field }) => (<FormItem><FormLabel>Darlehensbetrag (EUR)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="schufaConsent" render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow">
                  <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <div>
                    <FormLabel>Zustimmung & Richtlinien</FormLabel>
                    <FormMessage />
                    <p className="text-sm text-muted-foreground">
                        Indem Sie dieses Kästchen ankreuzen, stimmen Sie einer SCHUFA-Prüfung zu und akzeptieren unsere{' '}
                        <Link href="/terms" className="underline hover:text-primary">Nutzungsbedingungen</Link> und{' '}
                        <Link href="/privacy" className="underline hover:text-primary">Datenschutzrichtlinie</Link>.
                    </p>
                  </div>
                </FormItem>
            )} />
            <Button type="submit">Antrag Senden</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
