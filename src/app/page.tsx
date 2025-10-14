
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ContactForm } from '@/components/contact-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Car, ShieldCheck, Banknote, Tag, KeyRound, ArrowRightLeft, Star, ThumbsUp, Wrench, Handshake, Gavel, ShoppingCart, CheckCircle, PercentSquare } from 'lucide-react';
import type { ReactNode } from 'react';
import { AnimatedImage } from '@/components/animated-image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AnimatedSection } from '@/components/animated-section';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { BidDialog } from '@/components/bid-dialog';
import { BuyNowDialog } from '@/components/buy-now-dialog';
import type { Vehicle } from '@/lib/types';

const featuredVehicles: Vehicle[] = [
  {
      id: 'tesla-model-s-2023',
      imageSrc: '/images/tesla-model-s.jpg',
      imageHint: 'electric sedan',
      name: '2023 Tesla Model S Plaid',
      price: '$89,990',
      status: 'For Sale',
      saleType: 'Buy Now',
      dealerName: 'Future Motors',
      dealerLocation: 'Palo Alto, CA',
  },
  {
      id: 'porsche-911-gt3-2024',
      imageSrc: '/images/porsche-911.jpg',
      imageHint: 'sports car',
      name: '2024 Porsche 911 GT3',
      price: '$182,900',
      status: 'For Sale',
      saleType: 'Bidding',
      biddingInfo: {
          activeBids: 12,
          hasReserve: true,
          reservePrice: '$180,000',
          currentUser: 'Alex R.',
      },
      dealerName: 'Prestige Imports',
      dealerLocation: 'Beverly Hills, CA',
  },
  {
      id: 'mustang-mach-e-2023',
      imageSrc: '/images/mustang-mach-e.jpg',
      imageHint: 'electric suv',
      name: '2023 Ford Mustang Mach-E',
      price: '$45,995',
      status: 'Sold',
      saleType: 'Buy Now',
      dealerName: 'All-American Auto',
      dealerLocation: 'Detroit, MI',
      discount: '$2,000 Off',
      originalPrice: '$47,995'
  },
];

export default function Home() {
  const [selectedBidVehicle, setSelectedBidVehicle] = useState<Vehicle | null>(null);
  const [selectedBuyVehicle, setSelectedBuyVehicle] = useState<Vehicle | null>(null);

  const handleCardButtonClick = (vehicle: Vehicle) => {
    if (vehicle.status === 'Sold') {
      const page = vehicle.saleType === 'Bidding' ? `/bidding/${vehicle.id}` : `/purchase/${vehicle.id}`;
      window.location.href = page;
      return;
    }
    
    if (vehicle.saleType === 'Bidding') {
      setSelectedBidVehicle(vehicle);
    } else if (vehicle.saleType === 'Buy Now') {
      setSelectedBuyVehicle(vehicle);
    }
  };


  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white overflow-hidden">
            <div className="absolute inset-0 bg-black/50 z-10" />
            <Image
              src="/images/hero-car.jpg"
              alt="Luxury car driving on a scenic road"
              data-ai-hint="luxury car"
              fill
              className="object-cover animate-zoom-in"
              priority
            />
            <div className="relative z-20 container px-4">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight animate-fade-in-down">Welcome to AutoVerse</h1>
              <p className="mt-4 text-lg md:text-2xl max-w-3xl mx-auto animate-fade-in-up">A New Era of Automotive Experience</p>
              <Link href="/auth" className="mt-8 inline-block">
                <Button size="lg" className="text-lg px-8 py-6 transition-transform duration-300 hover:scale-105">Join the Experience</Button>
              </Link>
            </div>
          </section>

          {/* About Us Section */}
          <AnimatedSection as="section" id="about" className="py-16 md:py-24">
            <div className="container px-4">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-primary">About AutoVerse</h2>
                  <p className="mt-4 text-lg text-muted-foreground">
                    AutoVerse is not just a dealership; it's a revolution in car ownership. We're dedicated to providing a seamless, transparent, and personalized experience for every customer. From buying your dream car to ensuring it's protected, we're with you at every step of the journey.
                  </p>
                  <p className="mt-4 text-lg text-muted-foreground">
                    Our state-of-the-art platform combines cutting-edge technology with a passion for automobiles, making it easier than ever to navigate the world of cars.
                  </p>
                </div>
                <div className="relative h-80 rounded-lg overflow-hidden shadow-xl">
                  <AnimatedImage
                    src="/images/dealership.jpg"
                    alt="Modern car dealership interior"
                    data-ai-hint="dealership interior"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Our Mission Section */}
          <AnimatedSection as="section" id="mission" className="py-16 md:py-24 bg-card">
            <div className="container px-4 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-primary">Our Mission</h2>
              <p className="mt-4 text-lg max-w-3xl mx-auto text-muted-foreground">
                Our mission is to empower you with choice, convenience, and confidence. We believe that buying or managing a car should be an exciting and enjoyable process, not a stressful one. We are committed to integrity, innovation, and exceptional customer service.
              </p>
            </div>
          </AnimatedSection>
          
          {/* Why Choose Us Section */}
          <AnimatedSection as="section" id="why-us" className="py-16 md:py-24">
            <div className="container px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-primary">Why Choose AutoVerse?</h2>
                <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                  Experience the difference with our commitment to excellence.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <BenefitCard icon={<ThumbsUp className="w-8 h-8"/>} title="Quality Assurance" description="Every vehicle undergoes a rigorous inspection to ensure it meets our high standards." />
                <BenefitCard icon={<Handshake className="w-8 h-8"/>} title="Transparent Pricing" description="No hidden fees. We believe in honest, upfront pricing for a hassle-free experience." />
                <BenefitCard icon={<Wrench className="w-8 h-8"/>} title="Expert Service" description="Our team of certified technicians is here to provide top-tier maintenance and support." />
                <BenefitCard icon={<ShieldCheck className="w-8 h-8"/>} title="Customer-Centric" description="Your satisfaction is our priority. We're dedicated to providing personalized service." />
              </div>
            </div>
          </AnimatedSection>
          
          {/* Services Section */}
          <AnimatedSection as="section" id="services" className="py-16 md:py-24 bg-card">
            <div className="container px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-primary">Our Services</h2>
                <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                  Everything you need for your automotive journey, all in one place.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Link href="/buy">
                  <ServiceCard icon={<Car className="w-8 h-8"/>} title="Buy" description="Find your perfect car from our curated collection of new and pre-owned vehicles." />
                </Link>
                <Link href="/sell">
                  <ServiceCard icon={<Tag className="w-8 h-8"/>} title="Sell" description="Get a competitive, transparent offer for your car in minutes." />
                </Link>
                <ServiceCard icon={<ArrowRightLeft className="w-8 h-8"/>} title="Swap" description="Trade in your current vehicle for a new one with ease." />
                <Link href="/finance">
                  <ServiceCard icon={<Banknote className="w-8 h-8"/>} title="Finance" description="Explore flexible financing options tailored to your budget." />
                </Link>
                <Link href="/insure">
                  <ServiceCard icon={<ShieldCheck className="w-8 h-8"/>} title="Insure" description="Protect your investment with our comprehensive insurance plans." />
                </Link>
                <Link href="/rent">
                  <ServiceCard icon={<KeyRound className="w-8 h-8"/>} title="Rent / Lease" description="Enjoy the freedom of a car without the long-term commitment." />
                </Link>
              </div>
            </div>
          </AnimatedSection>

          {/* Top Picks Section */}
          <AnimatedSection as="section" id="featured" className="py-16 md:py-24">
              <div className="container px-4">
                  <div className="text-center mb-12">
                      <h2 className="text-3xl font-bold tracking-tight text-primary">Top Picks of the Month</h2>
                      <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                          Handpicked for quality, performance, and style. See what's trending.
                      </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {featuredVehicles.map((vehicle) => (
                          <FeaturedVehicleCard
                              key={vehicle.id}
                              vehicle={vehicle}
                              onButtonClick={handleCardButtonClick}
                          />
                      ))}
                  </div>
                   <div className="text-center mt-12">
                      <Button asChild size="lg">
                          <Link href="/buy">View All Inventory</Link>
                      </Button>
                  </div>
              </div>
          </AnimatedSection>
          
          {/* Testimonials Section */}
          <AnimatedSection as="section" id="testimonials" className="py-16 md:py-24 bg-card">
              <div className="container px-4">
                  <div className="text-center mb-12">
                      <h2 className="text-3xl font-bold tracking-tight text-primary">What Our Customers Say</h2>
                      <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                          Real stories from satisfied drivers.
                      </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      <TestimonialCard
                          quote="The entire process was incredibly smooth and transparent. I found the perfect car at a great price. Highly recommend AutoVerse!"
                          author="Sarah J."
                          avatar="/images/avatar-1.jpg"
                      />
                      <TestimonialCard
                          quote="I've never had a better car buying experience. The staff was friendly, knowledgeable, and not pushy at all. A+"
                          author="Michael B."
                          avatar="/images/avatar-2.jpg"
                      />
                      <TestimonialCard
                          quote="Selling my car through AutoVerse was a breeze. They gave me a fair offer instantly, and the paperwork was handled professionally."
                          author="Emily K."
                          avatar="/images/avatar-3.jpg"
                      />
                       <TestimonialCard
                          quote="The financing options were flexible and easy to understand. I got a great rate, and the team was super helpful throughout the process."
                          author="David L."
                          avatar="/images/avatar-4.jpg"
                      />
                      <TestimonialCard
                          quote="I was hesitant to buy a car online, but AutoVerse exceeded all my expectations. The virtual tour was fantastic, and the car was even better in person."
                          author="Jessica P."
                          avatar="/images/avatar-5.jpg"
                      />
                      <TestimonialCard
                          quote="Top-notch service from start to finish. They handled my trade-in seamlessly and gave me a great deal on my new SUV. I'll be back for my next purchase!"
                          author="Chris T."
                          avatar="/images/avatar-6.jpg"
                      />
                  </div>
              </div>
          </AnimatedSection>

          {/* Contact Us Section */}
          <AnimatedSection as="section" id="contact" className="py-16 md:py-24">
            <div className="container px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-primary">Feedback &amp; Help</h2>
                <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                  Have questions or feedback? We'd love to hear from you.
                </p>
              </div>
              <div className="max-w-4xl mx-auto">
                <ContactForm />
              </div>
            </div>
          </AnimatedSection>
        </main>
        <Footer />
      </div>
      <BidDialog vehicle={selectedBidVehicle} open={!!selectedBidVehicle} onOpenChange={(isOpen) => !isOpen && setSelectedBidVehicle(null)} />
      <BuyNowDialog vehicle={selectedBuyVehicle} open={!!selectedBuyVehicle} onOpenChange={(isOpen) => !isOpen && setSelectedBuyVehicle(null)} />
    </>
  );
}

function ServiceCard({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <Card className="text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl h-full">
      <CardHeader>
        <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit text-primary">
          {icon}
        </div>
        <CardTitle className="mt-4">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

type FeaturedVehicleCardProps = {
  vehicle: Vehicle;
  onButtonClick: (vehicle: Vehicle) => void;
};

function FeaturedVehicleCard({ vehicle, onButtonClick }: FeaturedVehicleCardProps) {
  const { imageSrc, imageHint, name, price, status, saleType, id, discount } = vehicle;
  const isSold = status === 'Sold';
  const isBidding = saleType === 'Bidding';
  
  const statusConfig = {
    'Sold': { text: 'Sold', icon: <CheckCircle />, className: 'bg-green-100 text-green-800' },
    'Bidding': { text: 'Bidding', icon: <Gavel />, className: 'bg-orange-100 text-orange-800' },
    'Buy Now': { text: 'Buy Now', icon: <ShoppingCart />, className: 'bg-blue-100 text-blue-800' },
  };

  const currentStatus = isSold ? 'Sold' : saleType!;
  const { text, icon, className } = statusConfig[currentStatus];

  const pageUrl = isBidding ? `/bidding/${id}` : `/purchase/${id}`;

  return (
    <Card className="overflow-hidden group flex flex-col">
       <Link href={pageUrl} aria-label={`View details for ${name}`}>
          <div className="relative aspect-video overflow-hidden">
            <AnimatedImage
              src={imageSrc}
              alt={name}
              data-ai-hint={imageHint}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {discount && (
              <Badge variant="destructive" className="absolute top-2 left-2 flex items-center gap-1">
                <PercentSquare className="h-4 w-4" /> {discount}
              </Badge>
            )}
            <Badge className={cn("absolute top-2 right-2 flex items-center gap-1", className)}>
                {icon} {text}
            </Badge>
          </div>
       </Link>
      <CardHeader>
        <Link href={pageUrl}>
          <CardTitle>{name}</CardTitle>
        </Link>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between">
        <div>
          <p className="text-2xl font-bold text-primary">{price}</p>
        </div>
        <Button className="w-full mt-4" disabled={isSold} onClick={() => onButtonClick(vehicle)}>
          {isSold ? 'View Details' : isBidding ? 'Place Bid' : 'Buy Now'}
        </Button>
      </CardContent>
    </Card>
  );
}


function BenefitCard({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <div className="text-center">
        <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit text-primary mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-2 text-muted-foreground">{description}</p>
    </div>
  );
}

function TestimonialCard({ quote, author, avatar }: { quote: string; author: string; avatar: string }) {
    return (
        <Card className="p-6 flex flex-col items-center text-center">
            <p className="text-muted-foreground italic mb-4">"{quote}"</p>
            <div className="flex items-center gap-4">
                <Avatar>
                    <AvatarImage src={avatar} alt={author} />
                    <AvatarFallback>{author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-semibold">{author}</p>
                    <div className="flex text-yellow-500">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                </div>
            </div>
        </Card>
    );
}

    

    

    