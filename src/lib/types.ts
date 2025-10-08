
export type Vehicle = {
    id: string;
    name: string;
    imageSrc: string;
    imageHint: string;
    price: string;
    status: 'For Sale' | 'Sold';
    saleType?: 'Bidding' | 'Buy Now';
    biddingInfo?: {
      activeBids: number;
      hasReserve: boolean;
      reservePrice?: string;
      currentUser: string;
    };
    dealerName?: string;
    dealerLocation?: string;
    description?: string;
    imageUrls?: string[];
    mileage?: number;
    year?: number;
    serviceHistory?: { date: string; service: string; mileage: number }[];
    discount?: string;
    originalPrice?: string;
  };
