
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Car, Users, Landmark, User, Gavel, ShoppingCart, CheckCircle, MapPin, Gauge, Calendar, Wrench, PercentSquare, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { AnimatedSection } from '@/components/animated-section';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import type { Vehicle } from '@/lib/types';


// Mock data - in a real app this would come from a database
const vehicles: Vehicle[] = [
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
        description: 'Experience ludicrous speed with the Tesla Model S Plaid. With the quickest acceleration on Earth and a range of 396 miles, it\'s the future of driving.',
        imageUrls: [
            '/images/tesla-model-s.jpg',
            'https://picsum.photos/800/600?random=1',
            'https://picsum.photos/800/600?random=2',
        ],
        mileage: 5000,
        year: 2023,
        serviceHistory: [
            { date: '2023-10-01', service: 'Initial Inspection', mileage: 10 },
            { date: '2024-03-15', service: 'Software Update v11.1', mileage: 2500 },
        ],
    },
    {
        id: 'porsche-911-gt3-2024',
        imageSrc: '/images/porsche-911.jpg',
        imageHint: 'sports car',
        name: '2024 Porsche 911 GT3',
        price: '$182,900',
        status: 'For Sale',
        saleType: 'Bidding',
        biddingInfo: { activeBids: 12, hasReserve: true, reservePrice: '$180,000', currentUser: 'Alex R.'},
        description: 'The Porsche 911 GT3 is a high-performance machine built for the track but tamed for the road. Its naturally aspirated engine and precision handling are legendary.',
        imageUrls: ['/images/porsche-911.jpg', 'https://picsum.photos/800/600?random=3', 'https://picsum.photos/800/600?random=4'],
        mileage: 1200,
        year: 2024,
        serviceHistory: [ { date: '2024-02-20', service: 'Pre-delivery Inspection', mileage: 5 }, { date: '2024-06-01', service: 'First Oil Change', mileage: 1000 }],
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
        description: 'The Ford Mustang Mach-E combines iconic Mustang heritage with all-electric power. A thrilling ride with a spacious interior and advanced technology.',
        imageUrls: ['/images/mustang-mach-e.jpg', 'https://picsum.photos/800/600?random=5', 'https://picsum.photos/800/600?random=6'],
        mileage: 8000,
        year: 2023,
        serviceHistory: [ { date: '2023-05-10', service: 'Tire Rotation', mileage: 5000 }],
        dealerName: 'All-American Auto',
        dealerLocation: 'Detroit, MI',
        discount: '$2,000 Off',
        originalPrice: '$47,995'
    },
    {
        id: 'bmw-ix-2024',
        imageSrc: '/images/bmw-ix.jpg',
        imageHint: 'luxury suv',
        name: '2024 BMW iX',
        price: '$92,500',
        status: 'For Sale',
        saleType: 'Bidding',
        biddingInfo: { activeBids: 8, hasReserve: false, currentUser: 'Samantha B.'},
        description: 'The BMW iX is a visionary all-electric Sports Activity Vehicle. It boasts a minimalist interior, impressive range, and cutting-edge technology for the ultimate driving pleasure.',
        imageUrls: ['/images/bmw-ix.jpg', 'https://picsum.photos/800/600?random=7', 'https://picsum.photos/800/600?random=8'],
        mileage: 50,
        year: 2024,
        serviceHistory: [ { date: '2024-07-01', service: 'Pre-delivery Inspection', mileage: 2 }],
        dealerName: 'Bavarian Motors',
        dealerLocation: 'Munich, DE',
    },
    {
        id: 'rivian-r1t-2023',
        imageSrc: '/images/rivian-r1t.jpg',
        imageHint: 'electric truck',
        name: '2023 Rivian R1T',
        price: '$78,000',
        status: 'For Sale',
        saleType: 'Bidding',
        biddingInfo: { activeBids: 21, hasReserve: true, reservePrice: '$75,000', currentUser: 'Mike T.'},
        description: 'The Rivian R1T is the world\'s first electric adventure vehicle. With its quad-motor drive, it can conquer any terrain, from city streets to rugged trails.',
        imageUrls: ['/images/rivian-r1t.jpg', 'https://picsum.photos/800/600?random=9', 'https://picsum.photos/800/600?random=10'],
        mileage: 15000,
        year: 2023,
        serviceHistory: [ { date: '2023-08-01', service: '10,000 Mile Service', mileage: 10000 }, { date: '2024-01-20', service: 'Suspension Check', mileage: 14500 }],
        dealerName: 'Adventure Vehicles',
        dealerLocation: 'Moab, UT',
        discount: '5% Off',
        originalPrice: '$82,105'
    }
];

export default function PurchasePage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const vehicle = vehicles.find(v => v.id === params.id);
  const specialOffers = vehicles.filter(v => v.id !== params.id && v.discount);

  if (!vehicle) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Vehicle not found.</h1>
        <Button asChild className="mt-4">
          <Link href="/buy">Return to Listings</Link>
        </Button>
      </div>
    );
  }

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

      <main className="flex-1 py-12 md:py-20">
        <div className="container px-4">
          <AnimatedSection>
            <div className="grid md:grid-cols-2 gap-12 items-start">
              {/* Left Column: Image Carousel */}
              <div className="space-y-4">
                <Carousel className="w-full">
                  <CarouselContent>
                    {vehicle.imageUrls?.map((url, index) => (
                      <CarouselItem key={index}>
                        <div className="aspect-video relative rounded-lg overflow-hidden shadow-xl">
                          <Image src={url} alt={`${vehicle.name} image ${index + 1}`} fill className="object-cover" />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </Carousel>
                <div className="flex justify-around text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                    <div className="flex items-center gap-2">
                        <Gauge className="w-4 h-4" />
                        <span>{vehicle.mileage?.toLocaleString()} miles</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{vehicle.dealerLocation}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{vehicle.year}</span>
                    </div>
                </div>
              </div>


              {/* Right Column: Purchase Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-3xl">{vehicle.name}</CardTitle>
                  <CardDescription>{vehicle.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                   <div className="flex items-baseline gap-2">
                     <p className="text-4xl font-bold text-primary">{vehicle.price}</p>
                     {vehicle.discount && vehicle.originalPrice && <p className="text-lg text-muted-foreground line-through">{vehicle.originalPrice}</p>}
                   </div>
                   {vehicle.discount && <Badge variant="destructive" className="flex items-center gap-1 w-fit"><PercentSquare className="h-4 w-4"/> {vehicle.discount}</Badge>}
                  <Separator />
                  <div className="space-y-4">
                    <h3 className="font-bold text-lg flex items-center gap-2"><Wrench className="w-5 h-5" /> Service History</h3>
                    <div className="space-y-4">
                        {vehicle.serviceHistory && vehicle.serviceHistory.length > 0 ? vehicle.serviceHistory.map((item, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <div className="bg-primary/10 text-primary p-2 rounded-full">
                                    <CheckCircle className="w-5 h-5"/>
                                </div>
                                <div>
                                    <p className="font-semibold">{item.service}</p>
                                    <p className="text-sm text-muted-foreground">{new Date(item.date).toLocaleDateString()} at {item.mileage?.toLocaleString()} miles</p>
                                </div>
                            </div>
                        )) : <p className="text-muted-foreground">No service history available.</p>}
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full text-lg" size="lg">
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        Complete Purchase
                    </Button>
                </CardFooter>
              </Card>
            </div>
          </AnimatedSection>

          {/* Other Bids Section */}
          <AnimatedSection as="section" id="special-offers" className="py-16 md:py-24">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-primary">Special Offers</h2>
                <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                    Don't miss out on these other great deals.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {specialOffers.map((v) => (
                <SpecialOfferCard key={v.id} vehicle={v} />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </main>
    </div>
  );
}


function SpecialOfferCard({ vehicle }: { vehicle: Vehicle }) {
  const { imageSrc, imageHint, name, price, id, discount, originalPrice, status, saleType } = vehicle;
  const isSold = status === 'Sold';
  
  const statusConfig = {
    'Sold': { text: 'Sold', icon: <CheckCircle />, className: 'bg-green-100 text-green-800' },
    'Bidding': { text: 'Bidding', icon: <Gavel />, className: 'bg-orange-100 text-orange-800' },
    'Buy Now': { text: 'Buy Now', icon: <ShoppingCart />, className: 'bg-blue-100 text-blue-800' },
  };

  const currentStatus = isSold ? 'Sold' : saleType!;
  const statusBadge = statusConfig[currentStatus];

  return (
    <Card className="overflow-hidden group flex flex-col">
       <Link href={`/purchase/${id}`} aria-label={`View details for ${name}`}>
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={imageSrc}
              alt={name}
              data-ai-hint={imageHint}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {discount && (
                 <Badge variant="destructive" className="absolute top-2 left-2 flex items-center gap-1">
                    <PercentSquare className="h-4 w-4"/> {discount}
                </Badge>
            )}
            {statusBadge && (
              <Badge className={`absolute top-2 right-2 flex items-center gap-1 ${statusBadge.className}`}>
                {statusBadge.icon} {statusBadge.text}
              </Badge>
            )}
          </div>
       </Link>
      <CardHeader>
         <Link href={`/purchase/${id}`}>
            <CardTitle>{name}</CardTitle>
         </Link>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between">
        <div>
            <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold text-primary">{price}</p>
                {originalPrice && (
                    <p className="text-lg text-muted-foreground line-through">{originalPrice}</p>
                )}
            </div>
          <div className="flex text-yellow-500 mt-2">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
          </div>
        </div>
         <Button asChild className="w-full mt-4">
            <Link href={`/purchase/${id}`}>
                View Deal
            </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
