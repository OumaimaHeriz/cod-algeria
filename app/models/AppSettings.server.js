import prisma from "../db.server";
import { WILAYAS } from "../data/wilayas";

export async function getOrCreateAppSettings(shop) {
  let settings = await prisma.appSettings.findUnique({ where: { shop } });
  if (!settings) {
    settings = await prisma.appSettings.create({
      data: { shop, codFeeDefault: 0, minOrderAmount: 0, maxOrderAmount: 0, requirePhone: true },
    });
  }
  return settings;
}

export async function updateAppSettings(shop, data) {
  return prisma.appSettings.upsert({ where: { shop }, create: { shop, ...data }, update: data });
}

export async function getWilayaSettings(shop) {
  const existing = await prisma.wilayaSetting.findMany({ where: { shop } });
  const map = Object.fromEntries(existing.map((w) => [w.wilayaCode, w]));
  return WILAYAS.map((w) => ({
    wilayaCode: w.code,
    wilayaName: w.name,
    codFee: map[w.code]?.codFee ?? 0,
    enabled: map[w.code]?.enabled ?? true,
  }));
}

export async function updateWilayaSettings(shop, wilayaSettings) {
  const ops = wilayaSettings.map((w) =>
    prisma.wilayaSetting.upsert({
      where: { shop_wilayaCode: { shop, wilayaCode: w.wilayaCode } },
      create: { shop, wilayaCode: w.wilayaCode, wilayaName: w.wilayaName, codFee: parseFloat(w.codFee) || 0, enabled: w.enabled === true || w.enabled === "true" },
      update: { codFee: parseFloat(w.codFee) || 0, enabled: w.enabled === true || w.enabled === "true" },
    })
  );
  return prisma.$transaction(ops);
}
