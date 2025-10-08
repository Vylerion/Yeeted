
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Car, Users, Landmark, User, Gavel, ShoppingCart, CheckCircle, PercentSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { AnimatedSection } from '@/components/animated-section';
import { AnimatedImage } from '@/components/animated-image';
import { cn } from '@/lib/utils';
import type { Vehicle } from '@/lib/types';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';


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
        }
    },
    {
        id: 'mustang-mach-e-2023',
        imageSrc: '/images/mustang-mach-e.jpg',
        imageHint: 'electric suv',
        name: '2023 Ford Mustang Mach-E',
        price: '$45,995',
        status: 'Sold',
    },
    {
        id: 'bmw-ix-2024',
        imageSrc: '/images/bmw-ix.jpg',
        imageHint: 'luxury suv',
        name: '2024 BMW iX',
        price: '$92,500',
        status: 'For Sale',
        saleType: 'Bidding',
        biddingInfo: {
            activeBids: 8,
            hasReserve: false,
            currentUser: 'Samantha B.',
        }
    },
    {
        id: 'rivian-r1t-2023',
        imageSrc: '/images/rivian-r1t.jpg',
        imageHint: 'electric truck',
        name: '2023 Rivian R1T',
        price: '$78,000',
        status: 'For Sale',
        saleType: 'Bidding',
        biddingInfo: {
            activeBids: 21,
            hasReserve: true,
            reservePrice: '$75,000',
            currentUser: 'Mike T.',
        }
    }
];

export default function BiddingPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const vehicle = vehicles.find(v => v.id === params.id);
  const otherBids = vehicles.filter(v => v.id !== params.id && v.saleType === 'Bidding');

  if (!vehicle || vehicle.saleType !== 'Bidding') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Vehicle not found or not available for bidding.</h1>
        <Button asChild className="mt-4">
          <Link href="/">Return Home</Link>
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
              {/* Left Column: Image */}
              <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
                <Image
                  src={vehicle.imageSrc}
                  alt={vehicle.name}
                  data-ai-hint={vehicle.imageHint}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Right Column: Bidding Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-3xl">{vehicle.name}</CardTitle>
                  <CardDescription>Current bid: <span className="text-primary font-bold text-2xl">{vehicle.price}</span></CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-4 bg-muted rounded-lg">
                      <Users className="w-6 h-6 mx-auto mb-2 text-primary"/>
                      <p className="font-bold text-xl">{vehicle.biddingInfo?.activeBids}</p>
                      <p className="text-sm text-muted-foreground">Active Bids</p>
                    </div>
                    <div className="p-4 bg-muted rounded-lg">
                      <Landmark className="w-6 h-6 mx-auto mb-2 text-primary"/>
                      <p className="font-bold text-xl">{vehicle.biddingInfo?.hasReserve ? 'Yes' : 'No'}</p>
                      <p className="text-sm text-muted-foreground">Reserve</p>
                    </div>
                  </div>
                  {vehicle.biddingInfo?.hasReserve && (
                    <p className="text-center text-muted-foreground">Reserve Price: {vehicle.biddingInfo.reservePrice}</p>
                  )}
                  <Separator />
                   <div className="flex items-center gap-4">
                      <User className="w-6 h-6 text-muted-foreground"/>
                      <div>
                        <p className="text-sm text-muted-foreground">Current Highest Bidder</p>
                        <p className="font-semibold">{vehicle.biddingInfo?.currentUser}</p>
                      </div>
                   </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full text-lg" size="lg">Place Your Bid</Button>
                </CardFooter>
              </Card>
            </div>
          </AnimatedSection>

          {/* Other Bids Section */}
          <AnimatedSection as="section" id="other-bids" className="py-16 md:py-24">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-primary">Other Bids You May Be Interested In</h2>
                <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                    Continue the thrill of the auction with these other exciting vehicles.
                </p>
            </div>
            <ScrollArea>
              <div className="flex space-x-8 pb-4">
                {otherBids.map((v) => (
                  <div key={v.id} className="w-80 flex-shrink-0">
                    <FeaturedVehicleCard vehicle={v} />
                  </div>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </AnimatedSection>
        </div>
      </main>
    </div>
  );
}


function FeaturedVehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const { imageSrc, imageHint, name, price, status, saleType, id, discount } = vehicle;
  const isSold = status === 'Sold';
  const isBidding = saleType === 'Bidding';
  
  const statusConfig = {
    'Sold': { text: 'Sold', icon: <CheckCircle />, className: 'bg-green-100 text-green-800' },
    'Bidding': { text: 'Bidding', icon: <Gavel />, className: 'bg-orange-100 text-orange-800' },
    'Buy Now': { text: 'Buy Now', icon: <ShoppingCart />, className: 'bg-blue-100 text-blue-800' },
  };

  const currentStatus = isSold ? 'Sold' : saleType!;
  const { text, icon, className } = statusConfig[currentStatus] || {};

  return (
    <Card className="overflow-hidden group flex flex-col h-full">
       <Link href={`/bidding/${id}`} aria-label={`View details for ${name}`}>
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
            {text && icon && (
                <Badge className={cn("absolute top-2 right-2 flex items-center gap-1", className)}>
                    {icon} {text}
                </Badge>
            )}
          </div>
       </Link>
      <CardHeader>
         <Link href={`/bidding/${id}`}>
            <CardTitle>{name}</CardTitle>
         </Link>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between">
        <div>
          <p className="text-2xl font-bold text-primary">{price}</p>
          {isBidding && (
            <p className="text-sm text-muted-foreground mt-1">{vehicle.biddingInfo?.activeBids} bids</p>
          )}
        </div>
         <Button asChild className="w-full mt-4" disabled={isSold}>
            <Link href={`/bidding/${id}`}>
                {isSold ? 'View Details' : isBidding ? 'Place Bid' : 'Buy Now'}
            </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
