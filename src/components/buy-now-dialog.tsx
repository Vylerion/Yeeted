"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { ShoppingCart, Car } from 'lucide-react';
import type { Vehicle } from '@/lib/types';
import { Separator } from './ui/separator';
import Link from 'next/link';

interface BuyNowDialogProps {
  vehicle: Vehicle | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BuyNowDialog({ vehicle, open, onOpenChange }: BuyNowDialogProps) {
  if (!vehicle || vehicle.saleType !== 'Buy Now') return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Buy Now</DialogTitle>
          <DialogDescription>
            You are about to purchase the <strong>{vehicle.name}</strong>.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
            <div className="flex justify-between items-center">
                <p className="text-muted-foreground">Price</p>
                <p className="font-bold text-lg text-primary">{vehicle.price}</p>
            </div>
            <Separator />
            <div className="flex items-center gap-3">
                <Car className="w-5 h-5 text-muted-foreground"/>
                <div>
                    <p className="text-xs text-muted-foreground">Vehicle Status</p>
                    <p className="font-semibold text-sm">{vehicle.status}</p>
                </div>
             </div>
        </div>

        <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button asChild>
                <Link href={`/buy`}>
                  <ShoppingCart className="mr-2 h-4 w-4" /> View Purchase Details
                </Link>
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
