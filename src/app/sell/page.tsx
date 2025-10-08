
"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Car, Handshake, Upload, Bot, DollarSign, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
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
import { useState, useRef } from 'react';
import { evaluatePrice, type EvaluatePriceOutput } from '@/ai/flows/evaluate-price-flow';
import { SellPreviewDialog } from '@/components/sell-preview-dialog';
import { Badge } from '@/components/ui/badge';


const sellCarFormSchema = z.object({
  carName: z.string().min(2, { message: "Car name must be at least 2 characters." }),
  year: z.coerce.number().min(1900, { message: "Please enter a valid year." }).max(new Date().getFullYear() + 1, { message: "Year cannot be in the future." }),
  options: z.string().optional(),
  faults: z.string().optional(),
  serviceHistory: z.string().min(10, { message: "Please provide service history details (min. 10 characters)." }),
  mods: z.string().optional(),
  images: z.array(z.string()).min(4, { message: "Please upload at least 4 images." }).max(4, { message: "You can upload a maximum of 4 images." }),
  price: z.coerce.number().min(1, { message: "Please enter a valid price." }),
});

export type SellCarFormValues = z.infer<typeof sellCarFormSchema>;

export default function SellPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [aiPrice, setAiPrice] = useState<EvaluatePriceOutput | null>(null);
  const [isLoadingPrice, setIsLoadingPrice] = useState(false);
  const [previewData, setPreviewData] = useState<SellCarFormValues | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<SellCarFormValues>({
    resolver: zodResolver(sellCarFormSchema),
    defaultValues: {
      carName: "",
      year: "" as unknown as number, // Initialize with empty string
      options: "",
      faults: "",
      serviceHistory: "",
      mods: "",
      images: [],
      price: "" as unknown as number, // Initialize with empty string
    }
  });

  const handleGetAiPrice = async () => {
    const { carName, year } = form.getValues();
    if (!carName || !year) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please enter the car name and year to get an AI price evaluation.",
      });
      return;
    }
    setIsLoadingPrice(true);
    setAiPrice(null);
    try {
      const result = await evaluatePrice({ makeAndModel: carName, year: Number(year) });
      setAiPrice(result);
    } catch (error) {
      console.error("Error evaluating price:", error);
      toast({
        variant: "destructive",
        title: "AI Error",
        description: "Could not fetch AI price evaluation. Please try again.",
      });
    } finally {
      setIsLoadingPrice(false);
    }
  };
  
  const onSubmit = (data: SellCarFormValues) => {
    setPreviewData(data);
  };

  const handleFinalSubmit = () => {
    console.log("Final data submitted:", previewData);
    toast({
      title: "Listing Submitted!",
      description: "Your car details have been received. We'll be in touch shortly.",
    });
    setPreviewData(null);
    form.reset();
  }

  return (
    <>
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
                      name="images"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Upload Images (min. 4)</FormLabel>
                          <FormControl>
                             <div>
                                <Button
                                  type="button"
                                  variant="outline"
                                  onClick={() => fileInputRef.current?.click()}
                                >
                                  <Upload className="mr-2 h-4 w-4" />
                                  Select Images
                                </Button>
                                <Input
                                  type="file"
                                  ref={fileInputRef}
                                  multiple
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => {
                                      const files = Array.from(e.target.files || []);
                                      const fileUrls = files.slice(0, 4).map(file => URL.createObjectURL(file));
                                      field.onChange(fileUrls);
                                  }}
                                />
                                <div className="mt-4 grid grid-cols-4 gap-4">
                                  {field.value.map((url, index) => (
                                    <div key={index} className="relative aspect-square">
                                      <img src={url} alt={`Preview ${index + 1}`} className="w-full h-full object-cover rounded-md" />
                                    </div>
                                  ))}
                                </div>
                             </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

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

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Bot className="w-5 h-5" /> AI Price Evaluation</CardTitle>
                        <CardDescription>Get a suggested price based on market data for similar vehicles.</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Button type="button" onClick={handleGetAiPrice} disabled={isLoadingPrice}>
                          {isLoadingPrice && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                          Get AI Suggestion
                        </Button>
                        {aiPrice && (
                          <div className="p-4 bg-muted rounded-lg space-y-2">
                              <p className="text-lg font-bold">Suggested Price: <Badge variant="secondary">${aiPrice.suggestedPrice.toLocaleString()}</Badge></p>
                              <p className="text-sm text-muted-foreground">{aiPrice.reasoning}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                     <FormField
                        control={form.control}
                        name="price"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2 text-lg"><DollarSign className="w-5 h-5"/> Your Listing Price</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="e.g., 45000" {...field} />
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
    <SellPreviewDialog 
        data={previewData}
        open={!!previewData}
        onOpenChange={(isOpen) => !isOpen && setPreviewData(null)}
        onConfirm={handleFinalSubmit}
    />
    </>
  );
}
