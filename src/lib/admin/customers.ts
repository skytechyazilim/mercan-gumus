import "server-only";
import { listOrders, type Order } from "./orders-store";

export type Customer = {
  email: string;
  name: string;
  phone: string;
  city: string;
  ordersCount: number;
  totalSpent: number;
  firstOrderAt: string;
  lastOrderAt: string;
  orders: Order[];
};

export async function listCustomers(): Promise<Customer[]> {
  const orders = await listOrders();
  const byEmail = new Map<string, Customer>();

  for (const o of orders) {
    const key = o.customer.email.toLowerCase();
    const existing = byEmail.get(key);
    if (!existing) {
      byEmail.set(key, {
        email: o.customer.email,
        name: o.customer.name,
        phone: o.customer.phone,
        city: o.customer.city,
        ordersCount: 1,
        totalSpent: o.status === "CANCELED" ? 0 : o.total,
        firstOrderAt: o.createdAt,
        lastOrderAt: o.createdAt,
        orders: [o],
      });
    } else {
      existing.ordersCount += 1;
      if (o.status !== "CANCELED") existing.totalSpent += o.total;
      if (o.createdAt < existing.firstOrderAt) existing.firstOrderAt = o.createdAt;
      if (o.createdAt > existing.lastOrderAt) existing.lastOrderAt = o.createdAt;
      existing.orders.push(o);
    }
  }

  return [...byEmail.values()].sort(
    (a, b) => (a.lastOrderAt < b.lastOrderAt ? 1 : -1)
  );
}

export async function getCustomer(email: string) {
  const all = await listCustomers();
  return all.find((c) => c.email.toLowerCase() === email.toLowerCase());
}
