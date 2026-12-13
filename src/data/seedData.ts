import type { Product, ProductCategory } from "../types";

export const CATEGORIES: Array<"All items" | ProductCategory> = [
  "All items",
  "Stationery",
  "Lifestyle",
  "Bags",
  "Electronics",
];

export const CAMPUS_PICKUP_LOCATION = "Campus Hub — Main Lobby";
export const STANDARD_DELIVERY_FEE = 10000;

export const SEED_PRODUCTS: Product[] = [
  {
    id: "prod-notebook",
    name: "Everyday Notebook",
    description:
      "B5 dotted-grid notebook with 120gsm smooth paper and a durable soft-touch cover for lecture notes.",
    category: "Stationery",
    price: 18000,
    image: "/images/notebook.svg",
    stock: 25,
    available: true,
    featured: true,
  },
  {
    id: "prod-bottle",
    name: "Campus Bottle",
    description:
      "600ml insulated stainless steel bottle that keeps water cold through back-to-back classes.",
    category: "Lifestyle",
    price: 45000,
    image: "/images/bottle.svg",
    stock: 18,
    available: true,
    featured: true,
  },
  {
    id: "prod-backpack",
    name: "Metro Backpack",
    description:
      "Minimalist water-resistant daypack with a padded 15-inch laptop sleeve and quick-access front pocket.",
    category: "Bags",
    price: 189000,
    image: "/images/backpack.svg",
    stock: 10,
    available: true,
    featured: true,
  },
  {
    id: "prod-usbc",
    name: "USB-C Cable",
    description:
      "1.5m braided 60W fast-charging USB-C to USB-C cable built for laptops, tablets, and phones.",
    category: "Electronics",
    price: 35000,
    image: "/images/usbc-cable.svg",
    stock: 30,
    available: true,
    featured: true,
  },
  {
    id: "prod-mouse",
    name: "Wireless Mouse",
    description:
      "Quiet-click ergonomic wireless mouse ideal for library study sessions and group projects.",
    category: "Electronics",
    price: 79000,
    image: "/images/wireless-mouse.svg",
    stock: 14,
    available: true,
  },
  {
    id: "prod-highlighters",
    name: "Study Highlighters Set",
    description:
      "Set of 5 muted pastel chisel-tip highlighters that prevent bleed-through on textbook pages.",
    category: "Stationery",
    price: 22000,
    image: "/images/highlighters.svg",
    stock: 20,
    available: true,
  },
  {
    id: "prod-tote",
    name: "Canvas Tote Bag",
    description:
      "Heavyweight natural cotton tote sized for A4 folders, binders, and quick campus errands.",
    category: "Bags",
    price: 55000,
    image: "/images/tote-bag.svg",
    stock: 4,
    available: true,
  },
  {
    id: "prod-organizer",
    name: "Desk Organizer Cup",
    description:
      "Compact matte-finish desk caddy to keep pens, sticky notes, and cables tidy in your dorm.",
    category: "Lifestyle",
    price: 32000,
    image: "/images/desk-organizer.svg",
    stock: 12,
    available: true,
  },
];
