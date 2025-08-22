import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Car } from 'lucide-react';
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
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'electric sedan',
    status: 'New'
  },
  {
    id: 2,
    make: 'Porsche',
    model: '911 GT3',
    year: 2024,
    price: 182900,
    mileage: 1200,
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'sports car',
    status: 'Low Mileage'
  },
  {
    id: 3,
    make: 'Ford',
    model: 'Mustang Mach-E',
    year: 2023,
    price: 45995,
    mileage: 8000,
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'electric suv',
    status: 'Pre-owned'
  },
  {
    id: 4,
    make: 'BMW',
    model: 'iX',
    year: 2024,
    price: 87100,
    mileage: 50,
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'luxury suv',
    status: 'New'
  },
  {
    id: 5,
    make: 'Rivian',
    model: 'R1T',
    year: 2023,
    price: 73000,
    mileage: 15000,
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'electric truck',
    status: 'Pre-owned'
  },
  {
    id: 6,
    make: 'Audi',
    model: 'e-tron GT',
    year: 2023,
    price: 106500,
    mileage: 2500,
    imageUrl: 'https://placehold.co/600x400.png',
    aiHint: 'luxury electric',
    status: 'Low Mileage'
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
                  <CardDescription>{car.mileage.toLocaleString()} miles</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-2xl font-bold text-primary">${car.price.toLocaleString()}</p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">View Details</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
