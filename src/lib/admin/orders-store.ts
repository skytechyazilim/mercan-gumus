import "server-only";
import { readJsonStore, writeJsonStore } from "../file-store";

export type OrderStatus =
  | "PENDING"
  | "PAID"
  | "PREP"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELED";

export const ORDER_STATUSES: OrderStatus[] = [
  "PENDING",
  "PAID",
  "PREP",
  "SHIPPED",
  "DELIVERED",
  "CANCELED",
];

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  PENDING: "Beklemede",
  PAID: "Ödendi",
  PREP: "Hazırlanıyor",
  SHIPPED: "Kargoda",
  DELIVERED: "Teslim Edildi",
  CANCELED: "İptal",
};

// İzin verilen geçişler
export const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ["PAID", "CANCELED"],
  PAID: ["PREP", "CANCELED"],
  PREP: ["SHIPPED", "CANCELED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: [],
  CANCELED: [],
};

export type OrderItem = {
  productId: string;
  slug: string;
  title: string;
  imageUrl: string;
  unitPrice: number;
  qty: number;
  size?: string;
};

export type OrderCustomer = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  district: string;
  postcode?: string;
  note?: string;
};

export type Order = {
  id: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: "whatsapp" | "transfer" | "card";
  customer: OrderCustomer;
  createdAt: string;
  statusHistory: { status: OrderStatus; at: string; note?: string }[];
};

const FILENAME = "orders.json";

const SEED: Order[] = [
  {
    id: "MG-202605-001",
    status: "DELIVERED",
    paymentMethod: "transfer",
    items: [
      {
        productId: "p1",
        slug: "incili-pirlanta-yuzuk",
        title: "İncili Pırlanta Yüzük",
        imageUrl:
          "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80",
        unitPrice: 2450,
        qty: 1,
        size: "7",
      },
    ],
    subtotal: 2450,
    shipping: 0,
    total: 2450,
    customer: {
      name: "Ayşe Demir",
      email: "ayse.demir@example.com",
      phone: "+90 532 111 22 33",
      address: "Karşıyaka, Çiçek Sokak No:12 D:4",
      city: "İzmir",
      district: "Karşıyaka",
      postcode: "35530",
    },
    createdAt: "2026-04-28T09:14:00.000Z",
    statusHistory: [
      { status: "PENDING", at: "2026-04-28T09:14:00.000Z" },
      { status: "PAID", at: "2026-04-28T11:02:00.000Z", note: "Havale onaylandı" },
      { status: "PREP", at: "2026-04-29T10:00:00.000Z" },
      { status: "SHIPPED", at: "2026-04-30T14:20:00.000Z", note: "Aras Kargo 7283..." },
      { status: "DELIVERED", at: "2026-05-02T11:35:00.000Z" },
    ],
  },
  {
    id: "MG-202605-002",
    status: "SHIPPED",
    paymentMethod: "whatsapp",
    items: [
      {
        productId: "p3",
        slug: "zirkon-tasli-kupe",
        title: "Zirkon Taşlı Damla Küpe",
        imageUrl:
          "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=400&q=80",
        unitPrice: 890,
        qty: 2,
      },
      {
        productId: "p2",
        slug: "minimal-altin-kaplama-kolye",
        title: "Minimal Altın Kaplama Kolye",
        imageUrl:
          "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80",
        unitPrice: 1290,
        qty: 1,
      },
    ],
    subtotal: 3070,
    shipping: 0,
    total: 3070,
    customer: {
      name: "Elif Yılmaz",
      email: "elif.yilmaz@example.com",
      phone: "+90 535 444 55 66",
      address: "Bornova, Üniversite Cad. No:42",
      city: "İzmir",
      district: "Bornova",
    },
    createdAt: "2026-05-10T16:42:00.000Z",
    statusHistory: [
      { status: "PENDING", at: "2026-05-10T16:42:00.000Z" },
      { status: "PAID", at: "2026-05-10T18:10:00.000Z" },
      { status: "PREP", at: "2026-05-11T09:30:00.000Z" },
      { status: "SHIPPED", at: "2026-05-13T13:45:00.000Z", note: "MNG Kargo 9982..." },
    ],
  },
  {
    id: "MG-202605-003",
    status: "PAID",
    paymentMethod: "transfer",
    items: [
      {
        productId: "p8",
        slug: "set-takilar-3lu",
        title: "3'lü Set — Kolye Küpe Bileklik",
        imageUrl:
          "https://images.unsplash.com/photo-1620656798932-902bd1eea1ec?w=400&q=80",
        unitPrice: 3890,
        qty: 1,
      },
    ],
    subtotal: 3890,
    shipping: 0,
    total: 3890,
    customer: {
      name: "Selin Aksoy",
      email: "selin.aksoy@example.com",
      phone: "+90 533 777 88 99",
      address: "Alsancak, Kıbrıs Şehitleri Cd. No:8",
      city: "İzmir",
      district: "Konak",
      postcode: "35220",
      note: "Hediye paketi yapılsın lütfen — eşim için doğum günü hediyesi.",
    },
    createdAt: "2026-05-14T12:08:00.000Z",
    statusHistory: [
      { status: "PENDING", at: "2026-05-14T12:08:00.000Z" },
      { status: "PAID", at: "2026-05-14T14:35:00.000Z", note: "Havale onaylandı — Garanti BBVA" },
    ],
  },
  {
    id: "MG-202605-004",
    status: "PENDING",
    paymentMethod: "whatsapp",
    items: [
      {
        productId: "p5",
        slug: "klasik-tas-yuzuk",
        title: "Klasik Tek Taş Yüzük",
        imageUrl:
          "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&q=80",
        unitPrice: 3200,
        qty: 1,
        size: "8",
      },
    ],
    subtotal: 3200,
    shipping: 0,
    total: 3200,
    customer: {
      name: "Ayşe Demir",
      email: "ayse.demir@example.com",
      phone: "+90 532 111 22 33",
      address: "Karşıyaka, Çiçek Sokak No:12 D:4",
      city: "İzmir",
      district: "Karşıyaka",
      postcode: "35530",
    },
    createdAt: "2026-05-15T15:20:00.000Z",
    statusHistory: [
      { status: "PENDING", at: "2026-05-15T15:20:00.000Z" },
    ],
  },
];

async function read(): Promise<Order[]> {
  return readJsonStore<Order[]>(FILENAME, []);
}

async function write(orders: Order[]) {
  await writeJsonStore(FILENAME, orders);
}

async function ensureSeed(): Promise<Order[]> {
  const existing = await read();
  if (existing.length > 0) return existing;
  await write(SEED);
  return SEED;
}

export async function listOrders() {
  return ensureSeed();
}

export async function getOrder(id: string) {
  const all = await ensureSeed();
  return all.find((o) => o.id === id);
}

export async function updateOrderStatusInStore(
  id: string,
  newStatus: OrderStatus,
  note?: string
) {
  const all = await ensureSeed();
  const idx = all.findIndex((o) => o.id === id);
  if (idx < 0) throw new Error("Order not found");
  const current = all[idx];
  const allowed = ALLOWED_TRANSITIONS[current.status];
  if (!allowed.includes(newStatus)) {
    throw new Error(
      `Geçersiz geçiş: ${current.status} → ${newStatus}`
    );
  }
  const updated: Order = {
    ...current,
    status: newStatus,
    statusHistory: [
      ...current.statusHistory,
      { status: newStatus, at: new Date().toISOString(), note },
    ],
  };
  all[idx] = updated;
  await write(all);
  return updated;
}
