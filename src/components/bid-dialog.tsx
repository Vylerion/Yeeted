
"use client";

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Users, Landmark, User, Gavel } from 'lucide-react';
import type { Vehicle } from '@/lib/types';
import { Separator } from './ui/separator';
import Link from 'next/link';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useToast } from '@/hooks/use-toast';

interface BidDialogProps {
  vehicle: Vehicle | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BidDialog({ vehicle, open, onOpenChange }: BidDialogProps) {
  const { toast } = useToast();
  const [bidAmount, setBidAmount] = useState('');

  if (!vehicle || !vehicle.biddingInfo) return null;

  const handlePlaceBid = () => {
    if (!bidAmount) {
        toast({
            variant: "destructive",
            title: "Invalid Bid",
            description: "Please enter a bid amount.",
        });
        return;
    }
    toast({
        title: "Bid Placed!",
        description: `Your bid of $${bidAmount} for the ${vehicle.name} has been placed.`,
    });
    onOpenChange(false);
  };

  const currentBidNumber = parseFloat(vehicle.price.replace(/[$,]/g, ''));
  const nextBidSuggestion = Math.ceil((currentBidNumber + 500) / 500) * 500;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Place a Bid</DialogTitle>
          <DialogDescription>
            You are bidding on the <strong>{vehicle.name}</strong>.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
            <div className="flex justify-between items-center">
                <p className="text-muted-foreground">Current Bid</p>
                <p className="font-bold text-lg text-primary">{vehicle.price}</p>
            </div>
            <Separator />
             <div className="space-y-2">
                <Label htmlFor="bid-amount">Your Bid</Label>
                <Input 
                    id="bid-amount" 
                    type="number" 
                    placeholder={`e.g., ${nextBidSuggestion.toLocaleString()}`}
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                />
             </div>
            <Separator />
            <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 bg-muted rounded-lg">
                    <Users className="w-5 h-5 mx-auto mb-1 text-primary"/>
                    <p className="font-bold">{vehicle.biddingInfo.activeBids}</p>
                    <p className="text-xs text-muted-foreground">Active Bids</p>
                </div>
                <div className="p-3 bg-muted rounded-lg">
                    <Landmark className="w-5 h-5 mx-auto mb-1 text-primary"/>
                    <p className="font-bold">{vehicle.biddingInfo.hasReserve ? 'Yes' : 'No'}</p>
                    <p className="text-xs text-muted-foreground">Reserve</p>
                </div>
            </div>
            {vehicle.biddingInfo.hasReserve && (
                <p className="text-center text-sm text-muted-foreground">Reserve Price: {vehicle.biddingInfo.reservePrice}</p>
            )}
             <Separator />
             <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-muted-foreground"/>
                <div>
                    <p className="text-xs text-muted-foreground">Current Highest Bidder</p>
                    <p className="font-semibold text-sm">{vehicle.biddingInfo.currentUser}</p>
                </div>
             </div>
        </div>

        <DialogFooter className="sm:justify-between gap-2">
            <Button asChild variant="outline">
                <Link href={`/bidding/${vehicle.id}`}>More Details</Link>
            </Button>
            <Button onClick={handlePlaceBid}>
                <Gavel className="mr-2 h-4 w-4" /> Place Bid
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}