
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Car, KeyRound, Calendar, Gauge, Users, CheckCircle, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatedSection } from '@/components/animated-section';
import { Footer } from '@/components/footer';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const rentalCars = [
    {
        name: 'Tesla Model 3',
        price: '$99/day',
        type: 'Sedan',
        seats: 5,
        range: '333 miles',
        imageUrl: '/images/tesla-model-s.jpg',
        imageHint: 'electric sedan'
    },
    {
        name: 'BMW iX',
        price: '$150/day',
        type: 'SUV',
        seats: 5,
        range: '324 miles',
        imageUrl: '/images/bmw-ix.jpg',
        imageHint: 'luxury suv'
    },
    {
        name: 'Ford Mustang Mach-E',
        price: '$110/day',
        type: 'SUV',
        seats: 5,
        range: '312 miles',
        imageUrl: '/images/mustang-mach-e.jpg',
        imageHint: 'electric suv'
    },
    {
        name: 'Rivian R1T',
        price: '$180/day',
        type: 'Truck',
        seats: 5,
        range: '328 miles',
        imageUrl: '/images/rivian-r1t.jpg',
        imageHint: 'electric truck'
    },
];

const faqs = [
  {
    question: "What is required to rent a vehicle?",
    answer: "You'll need a valid driver's license, a major credit card in your name, and must meet the minimum age requirement of 25. International renters may need to provide a passport and an international driving permit."
  },
  {
    question: "Are insurance and mileage included?",
    answer: "Yes, all our rentals include comprehensive insurance coverage and a generous mileage allowance. For most vehicles, this is 200 miles per day. Unlimited mileage packages are available for an additional fee."
  },
  {
    question: "Can I choose a long-term lease instead?",
    answer: "Absolutely! We offer flexible leasing options from 1 to 24 months. Leasing provides a cost-effective way to drive a new car without the commitment of purchasing. Contact us for a custom lease quote."
  },
  {
    question: "What happens if the car breaks down?",
    answer: "All our rental and lease vehicles are covered by 24/7 roadside assistance. In the unlikely event of a breakdown, help is just a phone call away. We will arrange for a repair or a replacement vehicle as quickly as possible."
  }
];


export default function RentPage() {
  const router = useRouter();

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
            <div className="w-8"></div> {/* Spacer to balance header */}
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <AnimatedSection as="section" className="relative h-[50vh] flex items-center justify-center text-center text-white overflow-hidden">
            <div className="absolute inset-0 bg-black/60 z-10" />
            <Image
                src="/images/car-rental.jpg"
                alt="Keys to a rental car"
                data-ai-hint="car rental keys"
                fill
                className="object-cover"
                priority
            />
            <div className="relative z-20 container px-4">
                <div className="bg-primary/80 backdrop-blur-sm p-4 rounded-full w-fit mx-auto mb-4">
                    <KeyRound className="h-10 w-10 text-primary-foreground" />
                </div>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Flexible Rent & Lease Options</h1>
                <p className="mt-4 text-lg md:text-2xl max-w-3xl mx-auto">Drive the car you want, for as long as you need. No strings attached.</p>
            </div>
        </AnimatedSection>
        
        {/* How it works */}
        <AnimatedSection as="section" id="how-it-works" className="py-16 md:py-24">
             <div className="container px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tight text-primary">How It Works</h2>
                    <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                        Renting your dream car is as easy as 1-2-3.
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 text-center">
                    <div className="flex flex-col items-center">
                        <div className="text-primary bg-primary/10 p-4 rounded-full mb-4">
                            <Car className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-semibold">1. Choose Your Car</h3>
                        <p className="text-muted-foreground mt-2">Browse our curated selection of premium vehicles available for rent or lease.</p>
                    </div>
                     <div className="flex flex-col items-center">
                        <div className="text-primary bg-primary/10 p-4 rounded-full mb-4">
                            <Calendar className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-semibold">2. Select Your Plan</h3>
                        <p className="text-muted-foreground mt-2">Choose from daily, weekly, or monthly plans. We also offer custom long-term leases.</p>
                    </div>
                     <div className="flex flex-col items-center">
                        <div className="text-primary bg-primary/10 p-4 rounded-full mb-4">
                            <CheckCircle className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-semibold">3. Drive Away</h3>
                        <p className="text-muted-foreground mt-2">Book online and pick up your vehicle. It's that simple.</p>
                    </div>
                </div>
            </div>
        </AnimatedSection>


        {/* Featured Rentals Section */}
        <AnimatedSection as="section" id="featured-rentals" className="py-16 md:py-24 bg-card">
            <div className="container px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tight text-primary">Featured Rentals</h2>
                    <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                        Explore some of our most popular vehicles available for rent today.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {rentalCars.map((car) => (
                       <Card key={car.name} className="overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-xl">
                          <div className="relative aspect-video">
                            <Image
                              src={car.imageUrl}
                              alt={car.name}
                              data-ai-hint={car.imageHint}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <CardHeader>
                            <CardTitle>{car.name}</CardTitle>
                            <CardDescription>{car.type}</CardDescription>
                          </CardHeader>
                          <CardContent className="flex-1 space-y-4">
                              <p className="text-2xl font-bold text-primary">{car.price}</p>
                               <div className="flex justify-between text-sm text-muted-foreground">
                                  <div className="flex items-center gap-2">
                                      <Users className="w-4 h-4" />
                                      <span>{car.seats} Seats</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                      <Gauge className="w-4 h-4" />
                                      <span>{car.range}</span>
                                  </div>
                              </div>
                          </CardContent>
                          <CardContent>
                            <Button className="w-full">Book Now</Button>
                          </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </AnimatedSection>
        
        {/* FAQ Section */}
        <AnimatedSection as="section" id="faq" className="py-16 md:py-24">
             <div className="container px-4 max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tight text-primary">Frequently Asked Questions</h2>
                    <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                        Have questions? We've got answers.
                    </p>
                </div>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-lg">
                        <div className="flex items-center gap-4">
                            <HelpCircle className="w-5 h-5 text-primary" />
                            <span>{faq.question}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="text-base text-muted-foreground pl-9">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
             </div>
        </AnimatedSection>


      </main>
      <Footer />
    </div>
  );
}
