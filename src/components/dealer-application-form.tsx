
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Building, User, Mail, Phone, Hash, FileText, Map } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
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

interface DealerApplicationFormProps {
    country: string;
}

const countrySpecifics: Record<string, { addressPlaceholder: string, taxIdLabel: string }> = {
    usa: { addressPlaceholder: "123 Main Street, Anytown, USA 12345", taxIdLabel: "EIN / SSN" },
    uk: { addressPlaceholder: "123 High Street, London, SW1A 0AA", taxIdLabel: "VAT / UTR Number" },
    canada: { addressPlaceholder: "123 Yonge Street, Toronto, ON M5B 2H1", taxIdLabel: "Business Number (BN)" },
    default: { addressPlaceholder: "Enter your full business address", taxIdLabel: "Tax ID / Registration Number" }
};

export function DealerApplicationForm({ country }: DealerApplicationFormProps) {
  const { toast } = useToast();
  const specifics = countrySpecifics[country] || countrySpecifics.default;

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
    console.log("Dealer Application Submitted:", { ...data, country });
    toast({
      title: "Application Sent!",
      description: "Thank you for applying. We will review your submission and get back to you soon.",
    });
    form.reset();
  };

  return (
    <Card>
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
                    <FormLabel className="flex items-center gap-2"><Map className="w-4 h-4"/>Business Address</FormLabel>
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
  );
}

