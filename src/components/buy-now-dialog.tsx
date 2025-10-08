
"use client";

import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { ShoppingCart, Store, MapPin } from 'lucide-react';
import type { Vehicle } from '@/lib/types';
import { Separator } from './ui/separator';
import Link from 'next/link';
import { AnimatedImage } from './animated-image';

interface BuyNowDialogProps {
  vehicle: Vehicle | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BuyNowDialog({ vehicle, open, onOpenChange }: BuyNowDialogProps) {
  if (!vehicle || vehicle.saleType !== 'Buy Now' || vehicle.status === 'Sold') return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="relative aspect-video rounded-lg overflow-hidden mb-4">
            <AnimatedImage
              src={vehicle.imageSrc}
              alt={vehicle.name}
              data-ai-hint={vehicle.imageHint}
              fill
              className="object-cover"
            />
          </div>
          <DialogTitle className="text-2xl font-bold">{vehicle.name}</DialogTitle>
          <DialogDescription>
            You are about to purchase this vehicle.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
            <div className="flex justify-between items-center">
                <p className="text-muted-foreground">Price</p>
                <p className="font-bold text-lg text-primary">{vehicle.price}</p>
            </div>
            <Separator />
            <div className="flex items-center gap-3">
                <Store className="w-5 h-5 text-muted-foreground"/>
                <div>
                    <p className="text-xs text-muted-foreground">Dealer</p>
                    <p className="font-semibold text-sm">{vehicle.dealerName}</p>
                </div>
            </div>
             <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground"/>
                <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="font-semibold text-sm">{vehicle.dealerLocation}</p>
                </div>
             </div>
        </div>

        <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button asChild>
                <Link href={`/purchase/${vehicle.id}`}>
                  <ShoppingCart className="mr-2 h-4 w-4" /> View Purchase Details
                </Link>
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

    