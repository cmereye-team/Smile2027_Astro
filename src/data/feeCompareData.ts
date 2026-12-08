/*
 * @Description: /fee2/、/fee3/、/fee4/ 實驗對比版共用數據轉換模組（直接由 feeData 真值派生，刪除實驗頁時可一併整檔移除）
 */
import type { FeeData } from "@/data/feeData";
import { FAQ_ZH_HK, FAQ_ZH_CN, type FAQItem } from "@/data/faqData";
import { buildWhatsAppUrl } from "@/utils/whatsapp";
import { getLocalizedHref } from "@/i18n/utils";

export interface FeeComparePlan {
  id: string;
  selectLabel: string;
  fullHeaderHtml: string;
  accentColor: string;
  bodyBg: string;
  priceMainHtml: string;
  priceSubHtml: string;
  examPrice: string;
  hydration: string | boolean;
  ipl: string | boolean;
  doctorExam: boolean;
  followupHtml: string;
  enhancement: boolean;
  optometry: boolean;
  detailUrl: string;
  whatsappUrl: string;
  whatsappCta: string;
}

export interface FeeComparePreset {
  id: string;
  label: string;
  planIds: [string, string, string];
}

export type FeeFootnoteKey = "^" | "*" | "^^" | "#" | "##" | "※" | "###";

function splitComparePrice(raw: string): { mainHtml: string; subHtml: string } {
  const epsMatch = raw.match(
    /^<span[^>]*>([\s\S]*?)<\/span>\s*<span[^>]*>([\s\S]*?)<\/span>$/
  );
  if (epsMatch) {
    return {
      mainHtml: epsMatch[1].trim(),
      subHtml: epsMatch[2].replace(/<br\s*\/?>/gi, " ").trim(),
    };
  }
  const brIdx = raw.indexOf("<br");
  if (brIdx !== -1) {
    return {
      mainHtml: raw.slice(0, brIdx).trim(),
      subHtml: raw.slice(brIdx).replace(/^<br\s*\/?>/i, "").trim(),
    };
  }
  return { mainHtml: raw.trim(), subHtml: "" };
}

/**
 * 由既有 fee.table1 真值字典衍生結構化對比方案，保證價格、符號、腳註與 SchemaFeeCatalog 同源
 */
export function getFeeComparePlans(fee: FeeData, lang: string): FeeComparePlan[] {
  const isCn = lang === "zh-cn";
  const rows = fee.table1.rows;
  const headers = fee.table1.headers;

  const waPro = buildWhatsAppUrl("我想預約(W-09) SMILE Pro微笑激光矯視");
  const waIcl = buildWhatsAppUrl("我想預約(W-10) ICL植入式隱形眼鏡");
  const waSmile = buildWhatsAppUrl("我想預約(W-08) SMILE微笑激光矯視");
  const waLasik = buildWhatsAppUrl("我想預約(W-11) LASIK激光矯視/TPRK");

  const pPro2Care = splitComparePrice(rows.pro2CarePrice);
  const pPro2 = splitComparePrice(rows.pro2Price);
  const pPro1Care = splitComparePrice(rows.pro1CarePrice);
  const pPro1 = splitComparePrice(rows.pro1Price);
  const pIclV5 = splitComparePrice(rows.iclV5Price);
  const pIclV4c = splitComparePrice(rows.iclV4cPrice);
  const pSmile = splitComparePrice(rows.smilePrice);
  const pLasik = splitComparePrice(rows.lasikPrice);

  return [
    {
      id: "pro2-care",
      selectLabel: "SMILE Pro 2.0 Care",
      fullHeaderHtml: headers.pro2Care,
      accentColor: "#3c76cd",
      bodyBg: "#e7f1ff",
      priceMainHtml: pPro2Care.mainHtml,
      priceSubHtml: pPro2Care.subHtml,
      examPrice: rows.examPrice100,
      hydration: rows.hydrationTimes,
      ipl: rows.iplTimes,
      doctorExam: true,
      followupHtml: rows.followupTimes5,
      enhancement: true,
      optometry: true,
      detailUrl: getLocalizedHref("/smileProCare/", lang),
      whatsappUrl: waPro,
      whatsappCta: "whatsapp-w-09",
    },
    {
      id: "pro2",
      selectLabel: "SMILE Pro 2.0",
      fullHeaderHtml: headers.pro2,
      accentColor: "#41609e",
      bodyBg: "#d1e0f6",
      priceMainHtml: pPro2.mainHtml,
      priceSubHtml: pPro2.subHtml,
      examPrice: rows.examPrice100,
      hydration: rows.hydrationTimes,
      ipl: false,
      doctorExam: true,
      followupHtml: rows.followupTimes3,
      enhancement: true,
      optometry: true,
      detailUrl: getLocalizedHref("/smilePro/", lang),
      whatsappUrl: waPro,
      whatsappCta: "whatsapp-w-09",
    },
    {
      id: "pro1-care",
      selectLabel: "SMILE Pro 1.0 Care",
      fullHeaderHtml: headers.pro1Care,
      accentColor: "#8cb4f0",
      bodyBg: "#f1f5fc",
      priceMainHtml: pPro1Care.mainHtml,
      priceSubHtml: pPro1Care.subHtml,
      examPrice: rows.examPrice100,
      hydration: rows.hydrationTimes,
      ipl: rows.iplTimes,
      doctorExam: true,
      followupHtml: rows.followupTimes5,
      enhancement: true,
      optometry: true,
      detailUrl: getLocalizedHref("/smileProCare/", lang),
      whatsappUrl: waPro,
      whatsappCta: "whatsapp-w-09",
    },
    {
      id: "pro1",
      selectLabel: "SMILE Pro 1.0",
      fullHeaderHtml: headers.pro1,
      accentColor: "#719ad8",
      bodyBg: "#e3edff",
      priceMainHtml: pPro1.mainHtml,
      priceSubHtml: pPro1.subHtml,
      examPrice: rows.examPrice100,
      hydration: rows.hydrationTimes,
      ipl: false,
      doctorExam: true,
      followupHtml: rows.followupTimes3,
      enhancement: true,
      optometry: true,
      detailUrl: getLocalizedHref("/smilePro/", lang),
      whatsappUrl: waPro,
      whatsappCta: "whatsapp-w-09",
    },
    {
      id: "icl-v5",
      selectLabel: isCn ? "ICL V5 植入式隐形眼镜" : "ICL V5 植入式隱形眼鏡",
      fullHeaderHtml: headers.iclV5,
      accentColor: "#86d2c4",
      bodyBg: "#f1fcf9",
      priceMainHtml: pIclV5.mainHtml,
      priceSubHtml: pIclV5.subHtml,
      examPrice: rows.examPrice500,
      hydration: false,
      ipl: false,
      doctorExam: true,
      followupHtml: rows.followupTimes6Icl,
      enhancement: false,
      optometry: true,
      detailUrl: getLocalizedHref("/vision-correction-icl/", lang),
      whatsappUrl: waIcl,
      whatsappCta: "whatsapp-w-10",
    },
    {
      id: "icl-v4c",
      selectLabel: isCn ? "ICL V4C 植入式隐形眼镜" : "ICL V4C 植入式隱形眼鏡",
      fullHeaderHtml: headers.iclV4c,
      accentColor: "#4bc0ab",
      bodyBg: "#dffff9",
      priceMainHtml: pIclV4c.mainHtml,
      priceSubHtml: pIclV4c.subHtml,
      examPrice: rows.examPrice500,
      hydration: false,
      ipl: false,
      doctorExam: true,
      followupHtml: rows.followupTimes6Icl,
      enhancement: false,
      optometry: true,
      detailUrl: getLocalizedHref("/vision-correction-icl/", lang),
      whatsappUrl: waIcl,
      whatsappCta: "whatsapp-w-10",
    },
    {
      id: "smile",
      selectLabel: isCn ? "SMILE 微笑激光矫视" : "SMILE 微笑激光矯視",
      fullHeaderHtml: headers.smile,
      accentColor: "#8fd3ea",
      bodyBg: "#e2f8ff",
      priceMainHtml: pSmile.mainHtml,
      priceSubHtml: pSmile.subHtml,
      examPrice: rows.examPrice100,
      hydration: rows.hydrationTimes,
      ipl: false,
      doctorExam: true,
      followupHtml: rows.followupTimes3,
      enhancement: true,
      optometry: true,
      detailUrl: getLocalizedHref("/vision-correction/relex-smile/", lang),
      whatsappUrl: waSmile,
      whatsappCta: "whatsapp-w-08",
    },
    {
      id: "lasik",
      selectLabel: isCn ? "LASIK 激光矫视 / TPRK" : "LASIK 激光矯視 / TPRK",
      fullHeaderHtml: headers.lasik,
      accentColor: "#d8bb71",
      bodyBg: "#fbfcf1",
      priceMainHtml: pLasik.mainHtml,
      priceSubHtml: pLasik.subHtml,
      examPrice: rows.examPrice100,
      hydration: rows.hydrationTimes,
      ipl: false,
      doctorExam: true,
      followupHtml: rows.followupTimes3,
      enhancement: true,
      optometry: true,
      detailUrl: getLocalizedHref("/vision-correction-lasik/", lang),
      whatsappUrl: waLasik,
      whatsappCta: "whatsapp-w-11",
    },
  ];
}

/**
 * 將現有條款符號對照整理成 Popover 顯示字典（嚴格複用 fee.footnotes 原文，0 篡改）
 */
export function getFeeFootnoteMap(fee: FeeData): Record<FeeFootnoteKey, string> {
  const fn = fee.footnotes;
  return {
    "^": `${fn.text2}\n${fn.text2_1}${fn.text2_2}`,
    "*": fn.text2_3,
    "^^": `${fn.text3}\n${fn.text3_1}${fn.text3_2}`,
    "#": fn.text3_3,
    "##": fn.text3_4,
    "※": fn.text3_5,
    "###": fn.text3_7,
  };
}

/**
 * 將 HTML 中的 <sup>符號</sup> 轉為可 hover（PC）/ 點擊（移動端）展開條款的互動觸發鈕
 */
export function withInteractiveFootnotes(rawHtml: string, lang: string): string {
  const isCn = lang === "zh-cn";
  const prefix = isCn ? "查看条款细则" : "查看條款細則";
  return rawHtml.replace(
    /<sup[^>]*>\s*(\^\^|\^|\*|###|##|#|※)\s*<\/sup>/g,
    (_m, key: string) =>
      `<button type="button" class="fee-fn-trigger" data-fn-trigger="${key}" aria-label="${prefix} (${key})" aria-expanded="false">${key}</button>`
  );
}

export function getFeeComparePresets(lang: string): FeeComparePreset[] {
  const isCn = lang === "zh-cn";
  return [
    {
      id: "pro-care",
      label: isCn ? "Pro 2.0 Care vs 标准版" : "Pro 2.0 Care vs 標準版",
      planIds: ["pro2-care", "pro2", "pro1-care"],
    },
    {
      id: "pro-1-2",
      label: "SMILE Pro 2.0 vs 1.0",
      planIds: ["pro2", "pro1", "pro2-care"],
    },
    {
      id: "laser-all",
      label: "SMILE Pro vs SMILE vs LASIK",
      planIds: ["pro2", "smile", "lasik"],
    },
    {
      id: "icl",
      label: isCn ? "ICL V5 vs V4C 对比" : "ICL V5 vs V4C 對比",
      planIds: ["icl-v5", "icl-v4c", "pro2-care"],
    },
  ];
}

/**
 * 智慧連動配對字典：選擇主方案時自動帶出最佳對比項目，避免重複欄位或多次手動點選
 */
export function getFeeComparePairingMap(): Record<string, [string, string, string]> {
  return {
    "pro2-care": ["pro2-care", "pro2", "pro1-care"],
    pro2: ["pro2", "pro1", "pro2-care"],
    "pro1-care": ["pro1-care", "pro2-care", "pro1"],
    pro1: ["pro1", "pro2", "pro1-care"],
    "icl-v5": ["icl-v5", "icl-v4c", "pro2-care"],
    "icl-v4c": ["icl-v4c", "icl-v5", "pro2-care"],
    smile: ["smile", "pro2", "lasik"],
    lasik: ["lasik", "smile", "pro1"],
  };
}

/**
 * 凸顯療程次數中的數字（如 1次、5次、3次、6次），將數字放大為中文字的 2-3 倍
 */
export function formatCountHtml(rawHtml: string): string {
  return rawHtml.replace(
    /(\d+)次/g,
    '<span class="fee-count-num">$1</span><span class="fee-count-unit">次</span>'
  );
}

/**
 * 由既有 faqData.ts 真值抽取出與收費方案對比、Xtra 及老花相關之 FAQ（0 新增或篡改文案）
 */
const FEE_FAQ_IDS = [
  "faq-icl-5",
  "faq-smile-4",
  "faq-smile-14",
  "faq-lasik-14",
  "faq-presbyopia-1",
  "faq-presbyopia-3",
] as const;

export function getFeeRelatedFaqs(lang: string): FAQItem[] {
  const dict = lang === "zh-cn" ? FAQ_ZH_CN : FAQ_ZH_HK;
  const allItems = dict.sections.flatMap((s) => s.items);
  return FEE_FAQ_IDS.map((id) => allItems.find((item) => item.id === id)).filter(
    (item): item is FAQItem => Boolean(item)
  );
}


