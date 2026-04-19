import { useLoaderData, useNavigate } from "@remix-run/react";
import { json } from "@remix-run/node";
import { Page, Layout, Card, Text, BlockStack, InlineGrid, DataTable, Badge, EmptyState, Button, InlineStack } from "@shopify/polaris";
import { authenticate } from "~/shopify.server";
import { getCodOrderStats, getRecentCodOrders } from "~/models/CodOrder.server";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const [stats, recentOrders] = await Promise.all([
    getCodOrderStats(session.shop),
    getRecentCodOrders(session.shop, 8),
  ]);
  return json({ stats, recentOrders });
};

const STATUS_TONE = { pending: "attention", confirmed: "info", shipped: "warning", delivered: "success", cancelled: "critical" };

export default function Dashboard() {
  const { stats, recentOrders } = useLoaderData();
  const navigate = useNavigate();

  const rows = recentOrders.map((order) => [
    `#${order.orderNumber}`,
    order.customerName,
    order.customerPhone,
    order.wilaya,
    `${order.totalAmount.toLocaleString("fr-DZ")} DZD`,
    <Badge tone={STATUS_TONE[order.status] || "default"} key={order.id}>
      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
    </Badge>,
  ]);

  return (
    <Page title="COD Algeria" subtitle="Cash on Delivery Management for Algeria"
      primaryAction={{ content: "View All Orders", onAction: () => navigate("/app/orders") }}
      secondaryActions={[{ content: "Settings", onAction: () => navigate("/app/settings") }]}
    >
      <Layout>
        <Layout.Section>
          <InlineGrid columns={{ xs: 2, sm: 3, md: 6 }} gap="300">
            {[
              { title: "Total", value: stats.total },
              { title: "Pending", value: stats.pending },
              { title: "Confirmed", value: stats.confirmed },
              { title: "Shipped", value: stats.shipped },
              { title: "Delivered", value: stats.delivered },
              { title: "Cancelled", value: stats.cancelled },
            ].map(({ title, value }) => (
              <Card key={title}>
                <BlockStack gap="100">
                  <Text variant="bodySm" tone="subdued">{title}</Text>
                  <Text variant="headingLg">{value}</Text>
                </BlockStack>
              </Card>
            ))}
          </InlineGrid>
        </Layout.Section>
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <InlineStack align="space-between">
                <Text variant="headingMd">Delivered Revenue</Text>
                <Text variant="headingXl" fontWeight="bold">{stats.revenue.toLocaleString("fr-DZ")} DZD</Text>
              </InlineStack>
            </BlockStack>
          </Card>
        </Layout.Section>
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <InlineStack align="space-between">
                <Text variant="headingMd">Recent Orders</Text>
                <Button variant="plain" onClick={() => navigate("/app/orders")}>View all</Button>
              </InlineStack>
              {recentOrders.length === 0 ? (
                <EmptyState heading="No COD orders yet" image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png">
                  <p>COD orders will appear here automatically when customers place orders.</p>
                </EmptyState>
              ) : (
                <DataTable
                  columnContentTypes={["text","text","text","text","numeric","text"]}
                  headings={["Order #","Customer","Phone","Wilaya","Amount","Status"]}
                  rows={rows}
                />
              )}
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
