
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowLeft, Car, KeyRound, Calendar, Gauge, Users, CheckCircle, HelpCircle, Star, Gem, PercentSquare, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimatedSection } from '@/components/animated-section';
import { Footer } from '@/components/footer';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { RentalDialog, type RentalCar } from '@/components/rental-dialog';

const rentalCars: RentalCar[] = [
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

const luxuryRentals: RentalCar[] = [
    {
        name: 'Porsche 911 GT3',
        price: '$450/day',
        type: 'Sports Car',
        seats: 2,
        range: '300 miles',
        imageUrl: '/images/porsche-911.jpg',
        imageHint: 'sports car'
    },
    {
        name: 'Audi e-tron GT',
        price: '$380/day',
        type: 'Grand Tourer',
        seats: 4,
        range: '238 miles',
        imageUrl: '/images/audi-etron-gt.jpg',
        imageHint: 'luxury electric'
    }
];

const affordableRentals: RentalCar[] = [
     {
        name: 'Nissan Leaf',
        price: '$65/day',
        originalPrice: '$75/day',
        discount: '15% Off',
        type: 'Hatchback',
        seats: 5,
        range: '212 miles',
        imageUrl: 'https://picsum.photos/seed/1/800/600',
        imageHint: 'electric hatchback'
    },
    {
        name: 'Chevy Bolt EV',
        price: '$70/day',
        type: 'Hatchback',
        seats: 5,
        range: '259 miles',
        imageUrl: 'https://picsum.photos/seed/2/800/600',
        imageHint: 'compact electric'
    }
];


const masterFaqs = [
  {
    question: "What's required to rent a vehicle?",
    answer: "A valid driver's license, a major credit card in your name, and you must be 25 or older. It’s a simple, straightforward process designed to get you on the road quickly. International renters may need a passport and an international driving permit."
  },
  {
    question: "How flexible are the rental and lease plans?",
    answer: "Our plans are built around your life. Choose from daily, weekly, or monthly rentals. For longer needs, our leasing options (from 1 to 24 months) offer the new-car experience without the long-term ties of ownership. You're in complete control."
  },
  {
    question: "Can I swap my car if my needs change?",
    answer: "Absolutely. Flexibility is our promise. If you're on a multi-month plan and your needs change, we make it easy to swap your vehicle for another in our collection. It's the ultimate way to adapt to life's twists and turns."
  },
  {
    question: "Are there hidden costs like insurance or mileage?",
    answer: "No hidden fees, ever. Our pricing is transparent and all-inclusive. Every plan comes with comprehensive insurance and a generous daily mileage allowance. For total freedom, you can opt for our popular unlimited mileage package."
  },
  {
    question: "What happens in case of a breakdown?",
    answer: "Your peace of mind is paramount. All our vehicles are covered by 24/7 roadside assistance. In the rare event of an issue, help is just a phone call away. We'll handle everything, getting you a repair or a replacement vehicle swiftly."
  },
  {
    question: "What is the condition of the rental vehicles?",
    answer: "We maintain our fleet to the highest standards. Every vehicle undergoes a rigorous multi-point inspection and deep cleaning before each rental. You can expect a car that is in pristine, near-new condition, both mechanically and cosmetically."
  },
  {
    question: "Can I add another driver to the rental agreement?",
    answer: "Yes, you can add additional drivers to your rental agreement. They must also meet the minimum age and license requirements. A small daily fee may apply for each additional driver, ensuring everyone is fully insured and ready for the journey."
  },
  {
    question: "What is your cancellation policy?",
    answer: "We understand that plans can change. We offer free cancellations up to 48 hours before your scheduled pickup time. Cancellations within 48 hours may be subject to a small administrative fee. Our goal is to be as flexible as possible."
  },
  {
    question: "Do the cars come with charging cables?",
    answer: "Yes, every electric vehicle in our fleet comes equipped with the necessary charging cables for both standard home outlets (Level 1) and public charging stations (Level 2). We ensure you have everything you need to keep your EV powered up."
  }
];


export default function RentPage() {
  const router = useRouter();
  const [displayedFaqs, setDisplayedFaqs] = useState(masterFaqs.slice(0, 5));
  const [selectedCar, setSelectedCar] = useState<RentalCar | null>(null);

  const handleAccordionChange = () => {
    // Check if there are more questions to show
    if (displayedFaqs.length < masterFaqs.length) {
      const nextQuestionIndex = displayedFaqs.length;
      // Add the next question from the master list
      setDisplayedFaqs(prevFaqs => [...prevFaqs, masterFaqs[nextQuestionIndex]]);
    }
  };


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
                  <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Your Drive, Your Terms.</h1>
                  <p className="mt-4 text-lg md:text-2xl max-w-3xl mx-auto">Unlock the freedom of the open road without the burdens of ownership. Your perfect ride is just a few clicks away.</p>
              </div>
          </AnimatedSection>
          
          {/* How it works */}
          <AnimatedSection as="section" id="how-it-works" className="py-16 md:py-24">
               <div className="container px-4">
                  <div className="text-center mb-12">
                      <h2 className="text-3xl font-bold tracking-tight text-primary">Freedom in Three Simple Steps</h2>
                      <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                          We've designed a seamless experience to get you behind the wheel, hassle-free.
                      </p>
                  </div>
                  <div className="grid md:grid-cols-3 gap-8 text-center">
                      <div className="flex flex-col items-center">
                          <div className="text-primary bg-primary/10 p-4 rounded-full mb-4">
                              <Sparkles className="w-8 h-8" />
                          </div>
                          <h3 className="text-xl font-semibold">1. Discover Your Ride</h3>
                          <p className="text-muted-foreground mt-2">Explore our curated collection of premium vehicles. Find the one that fits your mood, your trip, or your dream.</p>
                      </div>
                       <div className="flex flex-col items-center">
                          <div className="text-primary bg-primary/10 p-4 rounded-full mb-4">
                              <Calendar className="w-8 h-8" />
                          </div>
                          <h3 className="text-xl font-semibold">2. Define Your Journey</h3>
                          <p className="text-muted-foreground mt-2">You're in control. Select a daily, weekly, or monthly plan. For ultimate flexibility, design a custom lease that fits your life.</p>
                      </div>
                       <div className="flex flex-col items-center">
                          <div className="text-primary bg-primary/10 p-4 rounded-full mb-4">
                              <CheckCircle className="w-8 h-8" />
                          </div>
                          <h3 className="text-xl font-semibold">3. Unlock and Drive</h3>
                          <p className="text-muted-foreground mt-2">Book instantly online, pick up your sanitized, ready-to-go vehicle, and start your adventure. It's that simple.</p>
                      </div>
                  </div>
              </div>
          </AnimatedSection>


          {/* Featured Rentals Section */}
          <AnimatedSection as="section" id="featured-rentals" className="py-16 md:py-24 bg-card">
              <div className="container px-4">
                  <div className="text-center mb-12">
                      <h2 className="text-3xl font-bold tracking-tight text-primary">Popular Choices</h2>
                      <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                          See what other drivers are choosing. These top picks are ready for your next journey.
                      </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                      {rentalCars.map((car) => (
                         <RentalCarCard key={car.name} car={car} onBookNow={() => setSelectedCar(car)} />
                      ))}
                  </div>
              </div>
          </AnimatedSection>

          {/* Tiers Section */}
          <AnimatedSection as="section" id="rental-tiers" className="py-16 md:py-24">
              <div className="container px-4">
                  <div className="text-center mb-12">
                      <h2 className="text-3xl font-bold tracking-tight text-primary">Plans Designed for You</h2>
                      <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                          Whether you need a car for a day or a year, we have a flexible plan that puts you in the driver's seat.
                      </p>
                  </div>
                  <div className="grid md:grid-cols-3 gap-8">
                      <TierCard
                          icon={<Car className="w-8 h-8" />}
                          title="Standard"
                          bestFor="Everyday Efficiency"
                          description="Reliable, efficient, and perfect for daily commutes or weekend errands."
                          features={['Generous Mileage Allowance', 'Comprehensive Insurance', '24/7 Roadside Assistance']}
                      />
                      <TierCard
                          icon={<Star className="w-8 h-8" />}
                          title="Premium"
                          bestFor="Elevated Comfort"
                          description="Experience superior comfort and advanced features for business trips or family adventures."
                          features={['Extended Mileage', 'Premium Insurance Coverage', 'Priority Customer Support']}
                          isFeatured={true}
                      />
                      <TierCard
                          icon={<Gem className="w-8 h-8" />}
                          title="Luxury"
                          bestFor="Ultimate Freedom & Performance"
                          description="Indulge in high-end sports cars and executive vehicles. The drive of your dreams awaits."
                          features={['Unlimited Mileage Option', 'Full-Coverage Premium Insurance', 'Personal Concierge Service']}
                      />
                  </div>
              </div>
          </AnimatedSection>

          {/* Luxury Rentals Section */}
          <AnimatedSection as="section" id="luxury-rentals" className="py-16 md:py-24 bg-card">
              <div className="container px-4">
                  <div className="text-center mb-12">
                      <h2 className="text-3xl font-bold tracking-tight text-primary">The Luxury Collection</h2>
                      <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                          Don't just drive, make a statement. Indulge in an unforgettable experience.
                      </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                      {luxuryRentals.map((car) => (
                         <RentalCarCard key={car.name} car={car} onBookNow={() => setSelectedCar(car)} />
                      ))}
                  </div>
              </div>
          </AnimatedSection>

          {/* Affordable Rentals Section */}
          <AnimatedSection as="section" id="affordable-rentals" className="py-16 md:py-24">
              <div className="container px-4">
                  <div className="text-center mb-12">
                      <h2 className="text-3xl font-bold tracking-tight text-primary">Smart & Affordable Rides</h2>
                      <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                          Exceptional value without compromise. Get the perfect car for your daily needs.
                      </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                      {affordableRentals.map((car) => (
                         <RentalCarCard key={car.name} car={car} onBookNow={() => setSelectedCar(car)} />
                      ))}
                  </div>
              </div>
          </AnimatedSection>

          
          {/* FAQ Section */}
          <AnimatedSection as="section" id="faq" className="py-16 md:py-24 bg-card">
               <div className="container px-4 max-w-4xl mx-auto">
                  <div className="text-center mb-12">
                      <h2 className="text-3xl font-bold tracking-tight text-primary">Your Questions, Answered</h2>
                      <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                          Everything you need to know to drive with confidence.
                      </p>
                  </div>
                  <Accordion type="single" collapsible className="w-full" onValueChange={handleAccordionChange}>
                    {displayedFaqs.map((faq, index) => (
                      <AnimatedSection as={AccordionItem} key={index} value={`item-${index}`}>
                        <AccordionTrigger className="text-lg text-left">
                          <div className="flex items-center gap-4">
                              <HelpCircle className="w-5 h-5 text-primary shrink-0" />
                              <span>{faq.question}</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="text-base text-muted-foreground pl-11">
                          {faq.answer}
                        </AccordionContent>
                      </AnimatedSection>
                    ))}
                  </Accordion>
               </div>
          </AnimatedSection>


        </main>
        <Footer />
      </div>
      <RentalDialog 
        car={selectedCar} 
        open={!!selectedCar} 
        onOpenChange={(isOpen) => !isOpen && setSelectedCar(null)} 
      />
    </>
  );
}

type RentalCarCardProps = {
    car: RentalCar;
    onBookNow: () => void;
}

function RentalCarCard({ car, onBookNow }: RentalCarCardProps) {
    return (
        <Card className="overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-xl group">
            <div className="relative aspect-video">
                <Image
                    src={car.imageUrl}
                    alt={car.name}
                    data-ai-hint={car.imageHint}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {car.discount && (
                    <Badge variant="destructive" className="absolute top-2 left-2 flex items-center gap-1">
                        <PercentSquare className="h-4 w-4" /> {car.discount}
                    </Badge>
                )}
            </div>
            <CardHeader>
                <CardTitle>{car.name}</CardTitle>
                <CardDescription>{car.type}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
                <div className="flex items-baseline gap-2">
                    <p className="text-2xl font-bold text-primary">{car.price}</p>
                    {car.originalPrice && <p className="text-sm text-muted-foreground line-through">{car.originalPrice}</p>}
                </div>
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
                <Button className="w-full" onClick={onBookNow}>Book Now</Button>
            </CardContent>
        </Card>
    );
}

function TierCard({ icon, title, bestFor, description, features, isFeatured = false }: { icon: React.ReactNode, title: string, bestFor: string, description: string, features: string[], isFeatured?: boolean }) {
    return (
        <Card className={cn("flex flex-col p-6 transition-all duration-300 h-full", isFeatured ? "border-primary shadow-primary/20 shadow-lg -translate-y-2" : "hover:shadow-xl hover:-translate-y-2")}>
            <div className={cn("p-4 rounded-full w-fit mb-4", isFeatured ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary")}>
                {icon}
            </div>
             <CardHeader className="p-0 text-left">
                <p className="font-semibold text-primary">{bestFor}</p>
                <CardTitle className="text-2xl">{title}</CardTitle>
                <CardDescription className="mt-2 text-base">{description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between p-0 mt-6 w-full text-left">
                <ul className="space-y-3">
                    {features.map(feature => (
                        <li key={feature} className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                            <span className="text-muted-foreground">{feature}</span>
                        </li>
                    ))}
                </ul>
                <Button className="w-full mt-6" variant={isFeatured ? 'default' : 'outline'}>
                    Choose {title}
                </Button>
            </CardContent>
        </Card>
    );
}

    
