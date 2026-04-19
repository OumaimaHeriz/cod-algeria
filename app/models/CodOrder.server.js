import prisma from "../db.server";

const PAGE_SIZE = 20;

export async function getCodOrderStats(shop) {
  const [total, pending, confirmed, shipped, delivered, cancelled, revenueResult] =
    await Promise.all([
      prisma.codOrder.count({ where: { shop } }),
      prisma.codOrder.count({ where: { shop, status: "pending" } }),
      prisma.codOrder.count({ where: { shop, status: "confirmed" } }),
      prisma.codOrder.count({ where: { shop, status: "shipped" } }),
      prisma.codOrder.count({ where: { shop, status: "delivered" } }),
      prisma.codOrder.count({ where: { shop, status: "cancelled" } }),
      prisma.codOrder.aggregate({ where: { shop, status: "delivered" }, _sum: { totalAmount: true } }),
    ]);
  return { total, pending, confirmed, shipped, delivered, cancelled, revenue: revenueResult._sum.totalAmount || 0 };
}

export async function getRecentCodOrders(shop, limit = 10) {
  return prisma.codOrder.findMany({ where: { shop }, orderBy: { createdAt: "desc" }, take: limit });
}

export async function getCodOrders(shop, { status = "", wilaya = "", page = 1 } = {}) {
  const where = { shop };
  if (status) where.status = status;
  if (wilaya) where.wilaya = wilaya;
  const [orders, total] = await Promise.all([
    prisma.codOrder.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
    prisma.codOrder.count({ where }),
  ]);
  return { orders, total, pageSize: PAGE_SIZE };
}

export async function getCodOrder(shop, id) {
  return prisma.codOrder.findFirst({ where: { shop, id } });
}

export async function updateCodOrderStatus(shop, id, status, notes) {
  const data = { status };
  if (notes !== undefined) data.notes = notes;
  return prisma.codOrder.update({ where: { id }, data });
}

export async function createCodOrder(shop, data) {
  return prisma.codOrder.upsert({
    where: { shop_shopifyOrderId: { shop, shopifyOrderId: data.shopifyOrderId } },
    create: { shop, ...data },
    update: { status: data.status || "pending" },
  });
}

export async function deleteCodOrder(shop, id) {
  return prisma.codOrder.deleteMany({ where: { shop, id } });
}

export function extractOrderData(order) {
  const shipping = order.shipping_address || {};
  const billing = order.billing_address || {};
  const address = shipping || billing;
  const phone = order.phone || shipping.phone || billing.phone || order.customer?.phone || "";
  const province = address.province || address.province_code || "";
  const wilaya = province.replace(/^\d+\s*-?\s*/, "").trim() || address.city || "";
  return {
    shopifyOrderId: String(order.id),
    orderNumber: String(order.order_number || order.name || order.id),
    customerName: `${order.customer?.first_name || ""} ${order.customer?.last_name || ""}`.trim() || address.name || "Unknown",
    customerPhone: phone,
    customerEmail: order.customer?.email || order.email || "",
    wilaya,
    commune: address.city || "",
    address: [address.address1, address.address2].filter(Boolean).join(", "),
    totalAmount: parseFloat(order.total_price || 0),
    codFee: 0,
    status: "pending",
  };
}
