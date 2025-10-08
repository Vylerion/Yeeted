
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
  codiceFiscale: z.string().length(16),
  email: z.string().email(),
  income: z.coerce.number().min(1),
  loanAmount: z.coerce.number().min(1),
  consent: z.boolean().refine(val => val === true),
});

type FormValues = z.infer<typeof formSchema>;

export function ItalyForm() {
  const { toast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { fullName: "", codiceFiscale: "", email: "", income: undefined, loanAmount: undefined, consent: false }
  });

  const onSubmit = (data: FormValues) => {
    console.log(data);
    toast({ title: "Domanda Inviata!" });
    form.reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Richiesta di Finanziamento (Italia)</CardTitle>
        <CardDescription>Si prega di compilare il modulo.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>Nome e Cognome</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="codiceFiscale" render={({ field }) => (<FormItem><FormLabel>Codice Fiscale</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="income" render={({ field }) => (<FormItem><FormLabel>Reddito Annuale (EUR)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="loanAmount" render={({ field }) => (<FormItem><FormLabel>Importo del Prestito (EUR)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
            <FormField control={form.control} name="consent" render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow">
                  <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <div>
                    <FormLabel>Consenso e Normative</FormLabel>
                    <FormMessage />
                    <p className="text-sm text-muted-foreground">
                        Selezionando questa casella, autorizzi il trattamento dei dati e accetti i nostri{' '}
                        <Link href="/terms" className="underline hover:text-primary">Termini di Servizio</Link> e la{' '}
                        <Link href="/privacy" className="underline hover:text-primary">Politica sulla Privacy</Link>.
                    </p>
                  </div>
                </FormItem>
            )} />
            <Button type="submit">Invia Richiesta</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
