export const CATEGORIES = ["Graphic Tees","Hoodies","Jackets","Long Sleeves","Baggy Pants","Jorts","Workwear","Beanies","Accessories"] as const;
export type Category = (typeof CATEGORIES)[number];
export type Status = "available" | "sold";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  /** Price in Philippine pesos */
  price: number;
  size: string;
  measurements: string;
  condition: string;
  description: string;
  /** Paths under /public (e.g. "/products/a001-1.jpg") or full URLs. First image is the cover. */
  images: string[];
  status: Status;
  featured?: boolean;
  newArrival?: boolean;
  rare?: boolean;
  limited?: boolean;
}
