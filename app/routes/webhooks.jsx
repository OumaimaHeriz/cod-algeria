import { authenticate } from "~/shopify.server";
import { createCodOrder, extractOrderData } from "~/models/CodOrder.server";
import prisma from "~/db.server";

export const action = async ({ request }) => {
  const { topic, shop, session, payload } = await authenticate.webhook(request);

  switch (topic) {
    case "ORDERS_CREATE": {
      const isCod = (payload.payment_gateway || "").toLowerCase().includes("cod") || (payload.payment_gateway || "").toLowerCase().includes("cash") || (payload.gateway || "").toLowerCase().includes("cash");
      if (isCod) await createCodOrder(shop, extractOrderData(payload));
      break;
    }
    case "ORDERS_CANCELLED":
      await prisma.codOrder.updateMany({ where: { shop, shopifyOrderId: String(payload.id) }, data: { status: "cancelled" } }).catch(() => {});
      break;
    case "ORDERS_UPDATED":
      if (payload.cancelled_at) await prisma.codOrder.updateMany({ where: { shop, shopifyOrderId: String(payload.id) }, data: { status: "cancelled" } }).catch(() => {});
      break;
    case "APP_UNINSTALLED":
      if (session) await prisma.session.deleteMany({ where: { shop } }).catch(() => {});
      break;
    default:
      throw new Response("Unhandled webhook topic", { status: 404 });
  }
  return new Response(null, { status: 200 });
};
