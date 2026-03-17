export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number | null;
  category_id: number;
  image_url: string | null;
  created_at: string;
  category: Category;
}

export interface ProductListResponse {
  items: Product[];
  total: number;
}
