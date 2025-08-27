import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Car, Heart, MapPin, Gauge, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const cars = [
  {
    id: 1,
    make: 'Tesla',
    model: 'Model S Plaid',
    year: 2023,
    price: 89990,
    mileage: 5000,
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'electric sedan',
    status: 'New',
    dealer: 'Future Motors',
    distance: 25,
  },
  {
    id: 2,
    make: 'Porsche',
    model: '911 GT3',
    year: 2024,
    price: 182900,
    mileage: 1200,
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'sports car',
    status: 'Low Mileage',
    dealer: 'Prestige Imports',
    distance: 15,
  },
  {
    id: 3,
    make: 'Ford',
    model: 'Mustang Mach-E',
    year: 2023,
    price: 45995,
    mileage: 8000,
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'electric suv',
    status: 'Pre-owned',
    dealer: 'All-American Auto',
    distance: 40,
  },
  {
    id: 4,
    make: 'BMW',
    model: 'iX',
    year: 2024,
    price: 87100,
    mileage: 50,
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'luxury suv',
    status: 'New',
    dealer: 'Bavarian Motors',
    distance: 5,
  },
  {
    id: 5,
    make: 'Rivian',
    model: 'R1T',
    year: 2023,
    price: 73000,
    mileage: 15000,
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'electric truck',
    status: 'Pre-owned',
    dealer: 'Adventure Vehicles',
    distance: 60,
  },
  {
    id: 6,
    make: 'Audi',
    model: 'e-tron GT',
    year: 2023,
    price: 106500,
    mileage: 2500,
    imageUrl: 'https://picsum.photos/600/400',
    aiHint: 'luxury electric',
    status: 'Low Mileage',
    dealer: 'Quattro Performance',
    distance: 22,
  },
];

export default function BuyPage() {
  return (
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
                  <Button>View Details</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
