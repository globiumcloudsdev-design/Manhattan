export interface Item {
  _id: string;
  productCode: string;
  name: string;
  category: string | { _id: string; name: string };
  categoryName?: string;
  price: number;
  stock: number;
  description?: string;
  packSize?: string;
  brand?: string;
  thumbnail?: {
    public_id: string;
    url: string;
  };
  images?: {
    public_id: string;
    url: string;
  }[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateItemInput {
  productCode: string;
  name: string;
  category: string;
  price: number;
  stock?: number;
  description?: string;
  packSize?: string;
  brand?: string;
  thumbnail?: {
    public_id: string;
    url: string;
  };
  images?: {
    public_id: string;
    url: string;
  }[];
  isActive?: boolean;
}

export interface UpdateItemInput {
  productCode?: string;
  name?: string;
  category?: string;
  price?: number;
  stock?: number;
  description?: string;
  packSize?: string;
  brand?: string;
  thumbnail?: {
    public_id: string;
    url: string;
  };
  images?: {
    public_id: string;
    url: string;
  }[];
  isActive?: boolean;
}

export interface ItemPaginationResponse {
  items: Item[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}
