
"use client";

import Image from 'next/image';
import { useState } from 'react';
import { addDays, format } from 'date-fns';
import { Calendar as CalendarIcon, KeyRound } from 'lucide-react';
import type { DateRange } from 'react-day-picker';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Separator } from './ui/separator';
import { Label } from './ui/label';

export type RentalCar = {
    name: string;
    price: string;
    type: string;
    seats: number;
    range: string;
    imageUrl: string;
    imageHint: string;
    discount?: string;
    originalPrice?: string;
};

interface RentalDialogProps {
  car: RentalCar | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RentalDialog({ car, open, onOpenChange }: RentalDialogProps) {
  const { toast } = useToast();
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 7),
  });

  if (!car) return null;

  const handleBooking = () => {
    if (!date?.from || !date?.to) {
        toast({
            variant: "destructive",
            title: "Invalid Dates",
            description: "Please select a start and end date for your rental.",
        });
        return;
    }
    toast({
        title: "Booking Confirmed!",
        description: `You have successfully booked the ${car.name}.`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
            <div className="relative aspect-video rounded-lg overflow-hidden mb-4">
                <Image
                    src={car.imageUrl}
                    alt={car.name}
                    data-ai-hint={car.imageHint}
                    fill
                    className="object-cover"
                />
            </div>
            <DialogTitle className="text-2xl font-bold">{car.name}</DialogTitle>
            <DialogDescription>
                Confirm your rental dates for the {car.name}.
            </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
            <div className="flex justify-between items-center">
                <p className="text-muted-foreground">Price per day</p>
                <p className="font-bold text-lg text-primary">{car.price}</p>
            </div>
            <Separator />
            <div className="grid gap-2">
              <Label htmlFor="date" className="font-semibold">Rental Dates</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    id="date"
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date?.from ? (
                      date.to ? (
                        <>
                          {format(date.from, "LLL dd, y")} -{" "}
                          {format(date.to, "LLL dd, y")}
                        </>
                      ) : (
                        format(date.from, "LLL dd, y")
                      )
                    ) : (
                      <span>Pick a date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={date?.from}
                    selected={date}
                    onSelect={setDate}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>
            </div>
        </div>

        <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button onClick={handleBooking}>
                <KeyRound className="mr-2 h-4 w-4" /> Confirm Booking
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
