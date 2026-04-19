import { useState, useCallback } from "react";
import { useLoaderData, useSubmit } from "@remix-run/react";
import { json } from "@remix-run/node";
import { Page, Layout, Card, Text, BlockStack, InlineStack, TextField, Checkbox, Button, Banner, DataTable } from "@shopify/polaris";
import { authenticate } from "~/shopify.server";
import { getOrCreateAppSettings, getWilayaSettings, updateAppSettings, updateWilayaSettings } from "~/models/AppSettings.server";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const [settings, wilayaSettings] = await Promise.all([getOrCreateAppSettings(session.shop), getWilayaSettings(session.shop)]);
  return json({ settings, wilayaSettings });
};

export const action = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const formData = await request.formData();
  const intent = formData.get("intent");
  if (intent === "settings") {
    await updateAppSettings(session.shop, { codFeeDefault: parseFloat(formData.get("codFeeDefault")) || 0, minOrderAmount: parseFloat(formData.get("minOrderAmount")) || 0, maxOrderAmount: parseFloat(formData.get("maxOrderAmount")) || 0, requirePhone: formData.get("requirePhone") === "true" });
    return json({ success: true });
  }
  if (intent === "wilayas") {
    await updateWilayaSettings(session.shop, JSON.parse(formData.get("wilayaSettings") || "[]"));
    return json({ success: true });
  }
  return json({ success: false });
};

export default function SettingsPage() {
  const { settings, wilayaSettings } = useLoaderData();
  const submit = useSubmit();
  const [codFeeDefault, setCodFeeDefault] = useState(String(settings.codFeeDefault));
  const [minOrderAmount, setMinOrderAmount] = useState(String(settings.minOrderAmount));
  const [maxOrderAmount, setMaxOrderAmount] = useState(String(settings.maxOrderAmount));
  const [requirePhone, setRequirePhone] = useState(settings.requirePhone);
  const [wilayas, setWilayas] = useState(wilayaSettings);
  const [saved, setSaved] = useState(null);

  const showSaved = (msg) => { setSaved(msg); setTimeout(() => setSaved(null), 3000); };
  const toggleWilaya = useCallback((code) => setWilayas((p) => p.map((w) => w.wilayaCode === code ? { ...w, enabled: !w.enabled } : w)), []);
  const setWilayaFee = useCallback((code, fee) => setWilayas((p) => p.map((w) => w.wilayaCode === code ? { ...w, codFee: fee } : w)), []);

  const wilayaRows = wilayas.map((w) => [
    w.wilayaCode, w.wilayaName,
    <Checkbox key={`e-${w.wilayaCode}`} label="" labelHidden checked={w.enabled} onChange={() => toggleWilaya(w.wilayaCode)} />,
    <div key={`f-${w.wilayaCode}`} style={{ width: 120 }}><TextField label="" labelHidden type="number" value={String(w.codFee)} onChange={(val) => setWilayaFee(w.wilayaCode, val)} suffix="DZD" autoComplete="off" /></div>,
  ]);

  return (
    <Page title="Settings" backAction={{ content: "Dashboard", url: "/app" }}>
      <Layout>
        {saved && <Layout.Section><Banner title={saved} tone="success" /></Layout.Section>}
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <Text variant="headingMd">General Settings</Text>
              <InlineStack gap="400" wrap>
                <div style={{ flex: 1, minWidth: 200 }}><TextField label="Default COD Fee" type="number" value={codFeeDefault} onChange={setCodFeeDefault} suffix="DZD" autoComplete="off" helpText="Applied when no wilaya-specific fee is set" /></div>
                <div style={{ flex: 1, minWidth: 200 }}><TextField label="Min Order Amount" type="number" value={minOrderAmount} onChange={setMinOrderAmount} suffix="DZD" autoComplete="off" helpText="0 = no minimum" /></div>
                <div style={{ flex: 1, minWidth: 200 }}><TextField label="Max Order Amount" type="number" value={maxOrderAmount} onChange={setMaxOrderAmount} suffix="DZD" autoComplete="off" helpText="0 = no maximum" /></div>
              </InlineStack>
              <Checkbox label="Require Algerian phone number" checked={requirePhone} onChange={setRequirePhone} helpText="Format: 05xx xx xx xx, 06xx xx xx xx, 07xx xx xx xx" />
              <Button variant="primary" onClick={() => { submit({ intent: "settings", codFeeDefault, minOrderAmount, maxOrderAmount, requirePhone: String(requirePhone) }, { method: "post" }); showSaved("Settings saved."); }}>Save General Settings</Button>
            </BlockStack>
          </Card>
        </Layout.Section>
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <InlineStack align="space-between">
                <Text variant="headingMd">Wilaya Configuration</Text>
                <InlineStack gap="200">
                  <Button size="slim" onClick={() => setWilayas((p) => p.map((w) => ({ ...w, enabled: true })))}>Enable All</Button>
                  <Button size="slim" tone="critical" onClick={() => setWilayas((p) => p.map((w) => ({ ...w, enabled: false })))}>Disable All</Button>
                </InlineStack>
              </InlineStack>
              <DataTable columnContentTypes={["numeric","text","text","numeric"]} headings={["Code","Wilaya","Enabled","COD Fee"]} rows={wilayaRows} />
              <Button variant="primary" onClick={() => { submit({ intent: "wilayas", wilayaSettings: JSON.stringify(wilayas) }, { method: "post" }); showSaved("Wilaya settings saved."); }}>Save Wilaya Settings</Button>
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
