
"use client";

import Link from 'next/link';
import { ArrowLeft, Car, Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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

const sellCarFormSchema = z.object({
  carName: z.string().min(2, { message: "Car name must be at least 2 characters." }),
  year: z.coerce.number().min(1900, { message: "Please enter a valid year." }).max(new Date().getFullYear() + 1, { message: "Year cannot be in the future." }),
  options: z.string().optional(),
  faults: z.string().optional(),
  serviceHistory: z.string().min(10, { message: "Please provide service history details (min. 10 characters)." }),
  mods: z.string().optional(),
});

type SellCarFormValues = z.infer<typeof sellCarFormSchema>;

export default function SellPage() {
  const { toast } = useToast();
  
  const form = useForm<SellCarFormValues>({
    resolver: zodResolver(sellCarFormSchema),
    defaultValues: {
      carName: "",
      year: undefined,
      options: "",
      faults: "",
      serviceHistory: "",
      mods: "",
    }
  });

  const onSubmit = (data: SellCarFormValues) => {
    console.log(data);
    toast({
      title: "Listing Submitted!",
      description: "Your car details have been received. We'll be in touch shortly.",
    });
    form.reset();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
            <Button variant="ghost" size="icon" asChild>
                <Link href="/experience">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Back to Services</span>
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
              <Handshake className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">Sell Your Car With Confidence</h1>
            <p className="mt-4 text-lg max-w-3xl mx-auto text-muted-foreground">
              At AutoVerse, we're committed to providing you with the best selling experience. Our transparent process ensures you get a fair and competitive offer for your vehicle, hassle-free. Just fill out the details below, and our team will get back to you with a great offer.
            </p>
          </AnimatedSection>
          
          <AnimatedSection>
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle>Vehicle Information</CardTitle>
                <CardDescription>Please provide as much detail as possible for an accurate valuation.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <FormField
                        control={form.control}
                        name="carName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Car Name & Model</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Tesla Model 3" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="year"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Year</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="e.g., 2023" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="options"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Options</FormLabel>
                          <FormControl>
                            <Textarea placeholder="e.g., Full Self-Driving, Premium Interior, 20'' Überturbine Wheels" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="faults"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Faults (if any)</FormLabel>
                          <FormControl>
                            <Textarea placeholder="e.g., Minor scratch on the rear bumper, passenger window motor is slow." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="serviceHistory"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Service History</FormLabel>
                          <FormControl>
                            <Textarea placeholder="e.g., All services done at authorized service centers. Last service at 40,000 miles." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="mods"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Modifications (if any)</FormLabel>
                          <FormControl>
                            <Textarea placeholder="e.g., aftermarket spoiler, tinted windows, upgraded sound system." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit">Get My Offer</Button>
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
