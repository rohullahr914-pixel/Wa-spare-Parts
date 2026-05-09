import type { AdminUser, Inquiry, WholesaleRequest } from "@/types";

export const adminUsers: AdminUser[] = [
  {
    id: "adm-001",
    name: "WA Spare Parts Admin",
    email: "nasrullah0201@icloud.com",
    passwordHash: "$2b$10$temporary-development-password-seeded-in-laravel",
    role: "owner",
    createdAt: "2026-05-01T09:00:00.000Z",
  },
];

export const inquiries: Inquiry[] = [
  {
    id: "inq-001",
    name: "Daniel Tan",
    phone: "+60 12-345 6789",
    email: "daniel@example.com",
    message: "Please confirm fitment for a Honda Civic 2022.",
    productId: "prd-001",
    status: "new",
    createdAt: "2026-05-06T10:35:00.000Z",
  },
  {
    id: "inq-002",
    name: "Aisha Rahman",
    phone: "+60 17-222 4411",
    email: "aisha@example.com",
    message: "Do you have same-day pickup in Kuala Lumpur?",
    productId: "prd-005",
    status: "in-review",
    createdAt: "2026-05-05T14:12:00.000Z",
  },
];

export const wholesaleRequests: WholesaleRequest[] = [
  {
    id: "whl-001",
    companyName: "Metro Auto Workshop",
    contactName: "Jason Lim",
    phone: "+60 13-500 9000",
    email: "procurement@metroauto.example",
    productNeed: "Brake pads, filters, and shock absorbers",
    quantity: 120,
    message: "Monthly recurring supply for workshop branches.",
    status: "new",
    createdAt: "2026-05-04T11:10:00.000Z",
  },
  {
    id: "whl-002",
    companyName: "Prime Fleet Care",
    contactName: "Nur Iman",
    phone: "+60 16-700 1122",
    email: "fleet@primecare.example",
    productNeed: "Toyota Hilux service kits",
    quantity: 80,
    message: "Please quote landed cost with available stock quantity.",
    status: "quoted",
    createdAt: "2026-05-03T09:48:00.000Z",
  },
];
