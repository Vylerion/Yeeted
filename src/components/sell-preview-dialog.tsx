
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
import type { SellCarFormValues } from '@/app/sell/page';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';

interface SellPreviewDialogProps {
  data: SellCarFormValues | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function SellPreviewDialog({ data, open, onOpenChange, onConfirm }: SellPreviewDialogProps) {
  if (!data) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Review Your Listing</DialogTitle>
          <DialogDescription>
            Please review the details below before submitting your offer request.
          </DialogDescription>
        </DialogHeader>
        
        <ScrollArea className="max-h-[60vh] pr-6">
            <div className="space-y-6 py-4">
                <div className="grid grid-cols-4 gap-4">
                    {data.images.map((url, index) => (
                        <div key={index} className="relative aspect-square">
                            <img src={url} alt={`Preview ${index + 1}`} className="w-full h-full object-cover rounded-md" />
                        </div>
                    ))}
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Car & Model</p>
                        <p className="font-semibold">{data.carName}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Year</p>
                        <p className="font-semibold">{data.year}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Listing Price</p>
                        <p className="font-bold text-lg text-primary">${data.price.toLocaleString()}</p>
                    </div>
                </div>

                <Separator />

                <div>
                    <p className="text-sm font-medium text-muted-foreground">Options</p>
                    <p className="font-semibold">{data.options || 'N/A'}</p>
                </div>
                 <div>
                    <p className="text-sm font-medium text-muted-foreground">Faults</p>
                    <p className="font-semibold">{data.faults || 'N/A'}</p>
                </div>
                <div>
                    <p className="text-sm font-medium text-muted-foreground">Service History</p>
                    <p className="font-semibold">{data.serviceHistory}</p>
                </div>
                 <div>
                    <p className="text-sm font-medium text-muted-foreground">Modifications</p>
                    <p className="font-semibold">{data.mods || 'N/A'}</p>
                </div>
            </div>
        </ScrollArea>

        <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)}>Edit</Button>
            <Button onClick={onConfirm}>Submit Listing</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
