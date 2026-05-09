export type StockStatus = "in-stock" | "low-stock" | "out-of-stock" | "preorder";

export type Product = {
  id: string;
  name: string;
  slug: string;
  sku: string;
  categoryId: string;
  brandId: string;
  carModels: string[];
  description: string;
  specifications: Record<string, string>;
  priceRM: number;
  priceUSD: number;
  stockStatus: StockStatus;
  quantity: number;
  images: string[];
  imageRecords?: ProductImage[];
  featured: boolean;
  bestseller: boolean;
  status?: "active" | "draft" | "archived";
  createdAt: string;
  updatedAt: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  status?: "active" | "draft" | "archived";
  productCount?: number;
};

export type Brand = {
  id: string;
  name: string;
  slug: string;
  logo: string;
  status?: "active" | "draft" | "archived";
  productCount?: number;
};

export type ProductImage = {
  id: string;
  productId: string;
  imagePath: string;
  url: string;
  altText?: string | null;
  sortOrder: number;
};

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "owner" | "manager" | "staff";
  createdAt: string;
};

export type Inquiry = {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject?: string;
  message: string;
  productId?: string;
  status: "new" | "in-review" | "resolved" | "closed";
  createdAt: string;
};

export type WholesaleRequest = {
  id: string;
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  productNeed: string;
  quantity: number;
  message: string;
  status: "new" | "quoted" | "closed" | "in-review";
  createdAt: string;
};

export type AdminSession = {
  token: string;
  user: Omit<AdminUser, "passwordHash" | "createdAt"> & {
    isAdmin: boolean;
  };
};
