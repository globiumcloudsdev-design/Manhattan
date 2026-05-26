export interface Product {
  // Core fields (from schema)
  id: string;                    // _id from MongoDB
  productCode: string;          // Unique product code
  name: string;                 // Product name
  category: string;             // Populated category name
  price: number;                // Product price
  stock: number;                // Available stock
  description: string;          // Product description
  packSize?: string;            // Pack size (optional)
  brand?: string;               // Brand name (optional)
  
  // Images (from schema)
  image: string;                // Thumbnail URL or first image
  thumbnail?: {
    public_id: string;
    url: string;
  };
  images?: {
    public_id: string;
    url: string;
  }[];
  
  // Status
  isActive: boolean;            // Is product active
  
  // Derived field
  specifications: string[];   // Derived from brand, packSize
}