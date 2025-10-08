
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { ArrowLeft, Car, Heart, MapPin, Gauge, Store, CheckCircle, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CarDetailsDialog } from '@/components/car-details-dialog';
import type { Car as CarType } from '@/components/car-details-dialog';

const cars: CarType[] = [
  {
    id: 1,
    make: 'Tesla',
    model: 'Model S Plaid',
    year: 2023,
    price: 89990,
    mileage: 5000,
    imageUrl: '/images/tesla-model-s.jpg',
    imageUrls: [
      '/images/tesla-model-s.jpg',
      'https://picsum.photos/800/600?random=1',
      'https://picsum.photos/800/600?random=2',
    ],
    aiHint: 'electric sedan',
    status: 'New',
    dealer: 'Future Motors',
    distance: 25,
    location: 'Palo Alto, CA',
    description: 'Experience ludicrous speed with the Tesla Model S Plaid. With the quickest acceleration on Earth and a range of 396 miles, it\'s the future of driving.',
    serviceHistory: [
      { date: '2023-10-01', service: 'Initial Inspection', mileage: 10 },
      { date: '2024-03-15', service: 'Software Update v11.1', mileage: 2500 },
    ],
  },
  {
    id: 2,
    make: 'Porsche',
    model: '911 GT3',
    year: 2024,
    price: 182900,
    mileage: 1200,
    imageUrl: '/images/porsche-911.jpg',
    imageUrls: [
        '/images/porsche-911.jpg',
        'https://picsum.photos/800/600?random=3',
        'https://picsum.photos/800/600?random=4',
    ],
    aiHint: 'sports car',
    status: 'Low Mileage',
    dealer: 'Prestige Imports',
    distance: 15,
    location: 'Beverly Hills, CA',
    description: 'The Porsche 911 GT3 is a high-performance machine built for the track but tamed for the road. Its naturally aspirated engine and precision handling are legendary.',
    serviceHistory: [
        { date: '2024-02-20', service: 'Pre-delivery Inspection', mileage: 5 },
        { date: '2024-06-01', service: 'First Oil Change', mileage: 1000 },
    ],
  },
  {
    id: 3,
    make: 'Ford',
    model: 'Mustang Mach-E',
    year: 2023,
    price: 45995,
    mileage: 8000,
    imageUrl: '/images/mustang-mach-e.jpg',
    imageUrls: [
        '/images/mustang-mach-e.jpg',
        'https://picsum.photos/800/600?random=5',
        'https://picsum.photos/800/600?random=6',
    ],
    aiHint: 'electric suv',
    status: 'Pre-owned',
    dealer: 'All-American Auto',
    distance: 40,
    location: 'Detroit, MI',
    description: 'The Ford Mustang Mach-E combines iconic Mustang heritage with all-electric power. A thrilling ride with a spacious interior and advanced technology.',
    serviceHistory: [
        { date: '2023-05-10', service: 'Tire Rotation', mileage: 5000 },
    ],
  },
  {
    id: 4,
    make: 'BMW',
    model: 'iX',
    year: 2024,
    price: 87100,
    mileage: 50,
    imageUrl: '/images/bmw-ix.jpg',
    imageUrls: [
        '/images/bmw-ix.jpg',
        'https://picsum.photos/800/600?random=7',
        'https://picsum.photos/800/600?random=8',
    ],
    aiHint: 'luxury suv',
    status: 'New',
    dealer: 'Bavarian Motors',
    distance: 5,
    location: 'Munich, DE',
    description: 'The BMW iX is a visionary all-electric Sports Activity Vehicle. It boasts a minimalist interior, impressive range, and cutting-edge technology for the ultimate driving pleasure.',
    serviceHistory: [
        { date: '2024-07-01', service: 'Pre-delivery Inspection', mileage: 2 },
    ],
  },
  {
    id: 5,
    make: 'Rivian',
    model: 'R1T',
    year: 2023,
    price: 73000,
    mileage: 15000,
    imageUrl: '/images/rivian-r1t.jpg',
    imageUrls: [
        '/images/rivian-r1t.jpg',
        'https://picsum.photos/800/600?random=9',
        'https://picsum.photos/800/600?random=10',
    ],
    aiHint: 'electric truck',
    status: 'Pre-owned',
    dealer: 'Adventure Vehicles',
    distance: 60,
    location: 'Moab, UT',
    description: 'The Rivian R1T is the world\'s first electric adventure vehicle. With its quad-motor drive, it can conquer any terrain, from city streets to rugged trails.',
    serviceHistory: [
        { date: '2023-08-01', service: '10,000 Mile Service', mileage: 10000 },
        { date: '2024-01-20', service: 'Suspension Check', mileage: 14500 },
    ],
  },
  {
    id: 6,
    make: 'Audi',
    model: 'e-tron GT',
    year: 2023,
    price: 106500,
    mileage: 2500,
    imageUrl: '/images/audi-etron-gt.jpg',
    imageUrls: [
        '/images/audi-etron-gt.jpg',
        'https://picsum.photos/800/600?random=11',
        'https://picsum.photos/800/600?random=12',
    ],
    aiHint: 'luxury electric',
    status: 'Low Mileage',
    dealer: 'Quattro Performance',
    distance: 22,
    location: 'Ingolstadt, DE',
    description: 'The Audi e-tron GT is a masterpiece of progressive design and electric performance. Its stunning aesthetics are matched by exhilarating acceleration and dynamic handling.',
    serviceHistory: [
        { date: '2023-11-10', service: 'Initial Inspection', mileage: 15 },
    ],
  },
];

export default function BuyPage() {
  const [selectedCar, setSelectedCar] = useState<CarType | null>(null);

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-14 max-w-screen-2xl items-center">
              <Button variant="ghost" size="icon" asChild>
                  <Link href="/experience">
                      <ArrowLeft className="h-4 w-4" />
                      <span className="sr-only">Back to Experiences</span>
                  </Link>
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

        <main className="flex-1 py-12 md:py-20">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">Find Your Next Ride</h1>
              <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                Explore our curated selection of high-quality vehicles.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cars.map((car) => (
                <Card key={car.id} className="overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-xl">
                  <div className="relative aspect-video">
                    <Image
                      src={car.imageUrl}
                      alt={`${car.make} ${car.model}`}
                      data-ai-hint={car.aiHint}
                      fill
                      className="object-cover"
                    />
                     <Badge className="absolute top-2 right-2">{car.status}</Badge>
                  </div>
                  <CardHeader>
                    <CardTitle>{car.year} {car.make} {car.model}</CardTitle>
                    <CardDescription>
                      <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                          <Store className="w-4 h-4" />
                          <span>{car.dealer}</span>
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 space-y-4">
                      <div className="flex justify-between items-center">
                           <p className="text-2xl font-bold text-primary">${car.price.toLocaleString()}</p>
                      </div>
                       <div className="flex justify-between text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                              <Gauge className="w-4 h-4" />
                              <span>{car.mileage.toLocaleString()} miles</span>
                          </div>
                          <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              <span>{car.distance} mi away</span>
                          </div>
                      </div>
                  </CardContent>
                  <CardFooter className="grid grid-cols-2 gap-4">
                    <Button variant="outline"><Heart className="mr-2 h-4 w-4" /> Wishlist</Button>
                    <Button onClick={() => setSelectedCar(car)}>View Details</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
      <CarDetailsDialog car={selectedCar} open={!!selectedCar} onOpenChange={(isOpen) => !isOpen && setSelectedCar(null)} />
    </>
  );
}

    