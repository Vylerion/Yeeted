"use client";

import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { MapPin, Gauge, Calendar, Wrench, CheckCircle } from 'lucide-react';
import { Separator } from './ui/separator';

export type Car = {
  id: number;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  imageUrl: string;
  imageUrls: string[];
  aiHint: string;
  status: string;
  dealer: string;
  distance: number;
  location: string;
  description: string;
  serviceHistory: { date: string; service: string; mileage: number }[];
};

interface CarDetailsDialogProps {
  car: Car | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CarDetailsDialog({ car, open, onOpenChange }: CarDetailsDialogProps) {
  if (!car) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold">{car.year} {car.make} {car.model}</DialogTitle>
          <DialogDescription>
             <Badge>{car.status}</Badge>
             <p className="text-2xl font-bold text-primary mt-2">${car.price.toLocaleString()}</p>
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2 gap-8 overflow-y-auto pr-4">
          <div className="space-y-4">
            <Carousel className="w-full">
              <CarouselContent>
                {car.imageUrls.map((url, index) => (
                  <CarouselItem key={index}>
                    <div className="aspect-video relative rounded-lg overflow-hidden">
                      <Image src={url} alt={`${car.make} ${car.model} image ${index + 1}`} fill className="object-cover" />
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
                    <span>{car.mileage.toLocaleString()} miles</span>
                </div>
                <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{car.location}</span>
                </div>
                 <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{car.year}</span>
                </div>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Description</h3>
              <p className="text-muted-foreground">{car.description}</p>
            </div>
          </div>
          
          <div className="space-y-4">
             <h3 className="font-bold text-lg flex items-center gap-2"><Wrench className="w-5 h-5" /> Service History</h3>
             <div className="space-y-4">
                {car.serviceHistory.length > 0 ? car.serviceHistory.map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                        <div className="bg-primary/10 text-primary p-2 rounded-full">
                            <CheckCircle className="w-5 h-5"/>
                        </div>
                        <div>
                            <p className="font-semibold">{item.service}</p>
                            <p className="text-sm text-muted-foreground">{new Date(item.date).toLocaleDateString()} at {item.mileage.toLocaleString()} miles</p>
                        </div>
                    </div>
                )) : <p className="text-muted-foreground">No service history available.</p>}
             </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
