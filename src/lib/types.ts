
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
  };

    