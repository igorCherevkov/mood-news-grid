export type BuyStatus = "idle" | "processing" | "in_cart";

export interface Product {
  id: number;
  title: string;
  artist: string;
  price: number;
  oldPrice?: number;
  available: boolean;
  description: string;
  images: string[];
}

export type StatusMap = Record<number, BuyStatus>;
