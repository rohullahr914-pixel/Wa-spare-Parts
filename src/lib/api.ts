import type { AdminSession, Brand, Category, Inquiry, Product, WholesaleRequest } from "@/types";

const DEFAULT_API_URL = "http://127.0.0.1:8000/api";
const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
const API_URL = configuredApiUrl ?? DEFAULT_API_URL;
const ADMIN_TOKEN_KEY = "wa_spare_parts_admin_token";
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=80";

type ApiEnvelope<T> = {
  data: T;
  message?: string;
};

type ApiOptions = Omit<RequestInit, "body"> & {
  body?: BodyInit | Record<string, unknown> | null;
  token?: string | null;
};

export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export function getAdminToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(ADMIN_TOKEN_KEY);
}

export function setAdminToken(token: string) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(ADMIN_TOKEN_KEY, token);
  }
}

export function clearAdminToken() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(ADMIN_TOKEN_KEY);
  }
}

function resolveApiUrl() {
  if (configuredApiUrl) return configuredApiUrl;

  if (process.env.NODE_ENV !== "production" && typeof window !== "undefined") {
    const host = window.location.hostname;
    const isPrivateLanHost =
      /^192\.168\.\d{1,3}\.\d{1,3}$/.test(host) ||
      /^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}$/.test(host);

    if (isPrivateLanHost) {
      return `http://${host}:8000/api`;
    }
  }

  return DEFAULT_API_URL;
}

async function apiFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const headers = new Headers(options.headers);
  const body = options.body;
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
  const token = options.token === undefined ? getAdminToken() : options.token;

  headers.set("Accept", "application/json");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  let requestBody: BodyInit | null | undefined;

  if (body && isFormData) {
    requestBody = body;
  } else if (body && typeof body === "object") {
    headers.set("Content-Type", "application/json");
    requestBody = JSON.stringify(body);
  } else {
    requestBody = body ?? undefined;
  }

  const response = await fetch(`${resolveApiUrl()}${path}`, {
    ...options,
    headers,
    body: requestBody,
    cache: options.cache ?? "no-store",
  });

  const text = await response.text();
  const payload = text ? JSON.parse(text) : {};

  if (!response.ok) {
    const message =
      payload?.message ??
      Object.values(payload?.errors ?? {}).flat().join(" ") ??
      `API request failed with status ${response.status}`;
    throw new ApiError(message, response.status, payload);
  }

  return payload as T;
}

function normalizeProduct(product: Product): Product {
  return {
    ...product,
    id: String(product.id),
    categoryId: String(product.categoryId ?? ""),
    brandId: String(product.brandId ?? ""),
    carModels: product.carModels ?? [],
    specifications: product.specifications ?? {},
    priceRM: Number(product.priceRM ?? 0),
    priceUSD: Number(product.priceUSD ?? 0),
    quantity: Number(product.quantity ?? 0),
    images: product.images?.length ? product.images : [FALLBACK_IMAGE],
    featured: Boolean(product.featured),
    bestseller: Boolean(product.bestseller),
    createdAt: product.createdAt ?? new Date().toISOString(),
    updatedAt: product.updatedAt ?? new Date().toISOString(),
  };
}

export async function fetchProducts() {
  const response = await apiFetch<ApiEnvelope<Product[]>>("/products");
  return response.data.map(normalizeProduct);
}

export async function fetchProduct(slug: string) {
  const response = await apiFetch<ApiEnvelope<Product>>(`/products/${encodeURIComponent(slug)}`);
  return normalizeProduct(response.data);
}

export async function fetchCategories() {
  const response = await apiFetch<ApiEnvelope<Category[]>>("/categories");
  return response.data.map((category) => ({ ...category, id: String(category.id), productCount: Number(category.productCount ?? 0) }));
}

export async function fetchBrands() {
  const response = await apiFetch<ApiEnvelope<Brand[]>>("/brands");
  return response.data.map((brand) => ({ ...brand, id: String(brand.id), productCount: Number(brand.productCount ?? 0) }));
}

export async function submitContactMessage(payload: {
  name: string;
  email?: string;
  phone?: string;
  subject?: string;
  message: string;
}) {
  return apiFetch<ApiEnvelope<Inquiry>>("/contact-messages", {
    method: "POST",
    body: payload,
  });
}

export async function submitWholesaleRequest(payload: {
  companyName: string;
  contactName: string;
  phone: string;
  email?: string;
  productNeed: string;
  quantity: number;
  message?: string;
}) {
  return apiFetch<ApiEnvelope<WholesaleRequest>>("/wholesale-requests", {
    method: "POST",
    body: {
      company_name: payload.companyName,
      contact_name: payload.contactName,
      phone: payload.phone,
      email: payload.email,
      product_need: payload.productNeed,
      quantity: payload.quantity,
      message: payload.message,
    },
  });
}

export async function adminLogin(email: string, password: string) {
  const response = await apiFetch<ApiEnvelope<AdminSession>>("/admin/login", {
    method: "POST",
    body: { email, password },
    token: null,
  });
  setAdminToken(response.data.token);
  return response.data;
}

export async function adminMe() {
  const response = await apiFetch<ApiEnvelope<AdminSession["user"]>>("/admin/me");
  return response.data;
}

export async function adminLogout() {
  try {
    await apiFetch<{ message: string }>("/admin/logout", { method: "POST" });
  } finally {
    clearAdminToken();
  }
}

export async function fetchAdminDashboard() {
  const response = await apiFetch<ApiEnvelope<{
    products: number;
    lowStock: number;
    categories: number;
    brands: number;
    contactMessages: number;
    wholesaleRequests: number;
  }>>("/admin/dashboard");
  return response.data;
}

export async function fetchAdminProducts() {
  const response = await apiFetch<ApiEnvelope<Product[]>>("/admin/products");
  return response.data.map(normalizeProduct);
}

export async function createAdminProduct(formData: FormData) {
  const response = await apiFetch<ApiEnvelope<Product>>("/admin/products", {
    method: "POST",
    body: formData,
  });
  return normalizeProduct(response.data);
}

export async function updateAdminProduct(id: string, formData: FormData) {
  const response = await apiFetch<ApiEnvelope<Product>>(`/admin/products/${id}`, {
    method: "POST",
    body: formData,
  });
  return normalizeProduct(response.data);
}

export async function deleteAdminProduct(id: string) {
  await apiFetch<{ message: string }>(`/admin/products/${id}`, { method: "DELETE" });
}

export async function fetchAdminCategories() {
  const response = await apiFetch<ApiEnvelope<Category[]>>("/admin/categories");
  return response.data.map((category) => ({ ...category, id: String(category.id), productCount: Number(category.productCount ?? 0) }));
}

export async function saveAdminCategory(payload: Partial<Category> & { name: string }, id?: string) {
  const response = await apiFetch<ApiEnvelope<Category>>(id ? `/admin/categories/${id}` : "/admin/categories", {
    method: id ? "PUT" : "POST",
    body: payload,
  });
  return response.data;
}

export async function deleteAdminCategory(id: string) {
  await apiFetch<{ message: string }>(`/admin/categories/${id}`, { method: "DELETE" });
}

export async function fetchAdminBrands() {
  const response = await apiFetch<ApiEnvelope<Brand[]>>("/admin/brands");
  return response.data.map((brand) => ({ ...brand, id: String(brand.id), productCount: Number(brand.productCount ?? 0) }));
}

export async function saveAdminBrand(payload: Partial<Brand> & { name: string }, id?: string) {
  const response = await apiFetch<ApiEnvelope<Brand>>(id ? `/admin/brands/${id}` : "/admin/brands", {
    method: id ? "PUT" : "POST",
    body: payload,
  });
  return response.data;
}

export async function deleteAdminBrand(id: string) {
  await apiFetch<{ message: string }>(`/admin/brands/${id}`, { method: "DELETE" });
}

export async function fetchAdminContactMessages() {
  const response = await apiFetch<ApiEnvelope<Inquiry[]>>("/admin/contact-messages");
  return response.data;
}

export async function updateAdminContactMessage(id: string, status: Inquiry["status"]) {
  const response = await apiFetch<ApiEnvelope<Inquiry>>(`/admin/contact-messages/${id}`, {
    method: "PUT",
    body: { status },
  });
  return response.data;
}

export async function fetchAdminWholesaleRequests() {
  const response = await apiFetch<ApiEnvelope<WholesaleRequest[]>>("/admin/wholesale-requests");
  return response.data;
}

export async function updateAdminWholesaleRequest(id: string, status: WholesaleRequest["status"]) {
  const response = await apiFetch<ApiEnvelope<WholesaleRequest>>(`/admin/wholesale-requests/${id}`, {
    method: "PUT",
    body: { status },
  });
  return response.data;
}

export async function fetchSiteSettings() {
  const response = await apiFetch<ApiEnvelope<Record<string, string>>>("/site-settings");
  return response.data;
}

export async function updateAdminSiteSettings(settings: Record<string, string>) {
  const response = await apiFetch<ApiEnvelope<Record<string, string>>>("/admin/site-settings", {
    method: "PUT",
    body: { settings },
  });
  return response.data;
}

export { API_URL };
