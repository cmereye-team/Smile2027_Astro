/*
 * @Description: /fee/ 收費對比、方案摘要、條款分組與常見問題數據模組（嚴格由既有真值字典提煉衍生）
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
 * 由既有 feeData、smileProData、smileProCareData、visionCorrectionIclData、relexSmileData、lasikData、faqData 真值提煉結構化區塊，0 幻覺改寫
 */
export interface FeeTermEntry {
  mark?: string;
  html: string;
}

export interface FeeTermGroup {
  id: string;
  title: string;
  entries: FeeTermEntry[];
}

export function getFeeHeroLead(lang: string): string {
  const isCn = lang === "zh-cn";
  return isCn
    ? "此为香港价钱，以上均为非指定医生双眼价钱（单眼方案已注明）。激光及植入式矫视收费由 HK$17,500 起，已包括术前检查费用（激光矫视 HK$100；ICL HK$500；若没有预约进行矫视需另外缴付）、指定次数免费医生复诊（不含药水费用）、无限视光检查及指定银行信用卡免息分期；另提供 SMILE Xtra 及 3 款老花矫视方案。"
    : "此為香港價錢，以上均為非指定醫生雙眼價錢（單眼方案已註明）。激光及植入式矯視收費由 HK$17,500 起，已包括術前檢查費用（激光矯視 HK$100；ICL HK$500；若沒有預約進行矯視需另外繳付）、指定次數免費醫生覆診（不含藥水費用）、無限視光檢查及指定銀行信用卡免息分期；另提供 SMILE Xtra 及 3 款老花矯視方案。";
}

export function getFeeTermGroups(fee: FeeData, lang: string): FeeTermGroup[] {
  const isCn = lang === "zh-cn";
  const fn = fee.footnotes;
  return [
    {
      id: "terms-payment",
      title: isCn ? "非指定医生价钱、免息分期与术前检查费" : "非指定醫生價錢、免息分期與術前檢查費",
      entries: [
        { html: fn.text1 },
        { mark: "^", html: `${fn.text2}<br />${fn.text2_1}${fn.text2_2}` },
        { mark: "^^", html: `${fn.text3}<br />${fn.text3_1}${fn.text3_2}` },
        { mark: "*", html: fn.text2_3 },
      ],
    },
    {
      id: "terms-followup",
      title: isCn ? "术后免费复诊、增进手术与护理安排" : "術後免費覆診、增進手術與護理安排",
      entries: [
        { mark: "#", html: fn.text3_3 },
        { mark: "##", html: fn.text3_4 },
        { mark: "###", html: fn.text3_7 },
        { mark: "※", html: fn.text3_5 },
        { mark: "//", html: fn.text3_6 },
      ],
    },
    {
      id: "terms-booking",
      title: isCn ? "查询、预约及注意事项" : "查詢、預約及注意事項",
      entries: [{ html: fn.text4 }, { html: fn.text5 }, { html: fn.text6 }],
    },
  ];
}

const FEE_FAQ_IDS = [
  "faq-icl-5",
  "faq-smile-4",
  "faq-smile-14",
  "faq-lasik-14",
  "faq-presbyopia-1",
  "faq-presbyopia-3",
] as const;

const FAQ_BOLD_PHRASES: Record<string, string[]> = {
  "faq-icl-5": [
    "來自瑞士個體化訂製",
    "来自瑞士个体化订制",
    "對醫生的技術要求會更高",
    "对医生的技术要求会更高",
  ],
  "faq-smile-4": [
    "只需切開一個2-4mm的小切口",
    "只需要切開一個2-4mm的小切口",
    "只需要切开一个2-4mm的小切口",
    "無需揭開角膜瓣，切口面積減少近80 %",
    "无需揭开角膜瓣，切口面积减少近80 %",
    "術後眼乾情況及感染機會較低，康復時間較快",
    "术后眼干情况及感染机会较低，康复时间较快",
  ],
  "faq-smile-14": [
    "角膜過薄、度數過深、懷疑有潛在錐形角膜風險的客人",
    "角膜过薄、度数过深、怀疑有潜在锥形角膜风险的客人",
    "可與SMILE微笑激光矯視同時進行",
    "可与SMILE微笑激光矫视同时进行",
  ],
  "faq-lasik-14": [
    "角膜太薄、度數過深、患有錐形角膜或角膜退化的患者",
    "角膜太薄、度数过深、患有锥形角膜或角膜退化的患者",
    "有效降低患者角膜擴張的風險",
    "有效降低患者角膜扩张的风险",
  ],
  "faq-presbyopia-1": [
    "全面的檢查與溝通",
    "全面的检查与沟通",
    "評估何種老花矯視是否適合你",
    "评估何种老花矫视是否适合你",
  ],
  "faq-presbyopia-3": [
    "40至50歲老花眼人群",
    "40至50岁老花眼人群",
    "矯正遠中近視力",
    "矫正远中近视力",
    "由醫生進行全面檢查後制定",
    "由医生进行全面检查后制定",
  ],
};

function emphasizeFaqContent(id: string, rawContent: string): string {
  const phrases = FAQ_BOLD_PHRASES[id];
  if (!phrases) return rawContent;
  let result = rawContent;
  for (const phrase of phrases) {
    if (result.includes(phrase) && !result.includes(`<strong>${phrase}</strong>`)) {
      result = result.replace(phrase, `<strong>${phrase}</strong>`);
    }
  }
  return result;
}

export function getFeeRelatedFaqs(lang: string): FAQItem[] {
  const isCn = lang === "zh-cn";
  const feePriorityFaqs: FAQItem[] = isCn
    ? [
        {
          id: "fee-faq-pro2-vs-pro1",
          title: "SMILE Pro 2.0 与 SMILE Pro 1.0 有何分别？收费相差多少？",
          content:
            "两者均采用德国 ZEISS VISUMAX 800 系统，<strong>单眼激光时间约 10 秒</strong>，微创切口约 2mm。主要分别在于 SMILE Pro 2.0 全新配置虹膜数据测量仪器与激光矫视数据平台，可在<strong>术中实时识别虹膜状态并自动追踪校正散光轴向（SMILE Pro 1.0 为手动追踪）</strong>；收费方面，<strong>SMILE Pro 2.0 标准版双眼 HK$24,600（Care 版 HK$26,350，EPS 用户 HK$25,850）</strong>，<strong>SMILE Pro 1.0 标准版双眼 HK$21,750（Care 版 HK$23,500，EPS 用户 HK$23,000）</strong>。",
        },
        {
          id: "fee-faq-care-diff",
          title: "SMILE Pro Care 1.0/2.0 与标准版有什么分别？",
          content:
            "升级 SMILE Pro Care 较标准版<strong>加港币$1,750（EPS 全数支付可享优惠价再减 $500）</strong>，并由 1 年内 3 次免费医生复诊<strong>升级至 5 次</strong>，及额外包括 <strong>1 次术后眼部彩光护理</strong>；两者均包括术前检查费港币$100、1 次眼睛水润护理、眼科专科医生检查、增进手术及无限视光检查。",
        },
        {
          id: "fee-faq-included",
          title: "矫视收费已包括什么？术前检查费用如何计算？",
          content:
            "以上均为<strong>香港非指定医生双眼价钱（CMER CLEAR-Vision 人工晶体以单眼计）</strong>，已包括<strong>术前检查费用（SMILE Pro、SMILE、LASIK、Presbyond LBV 为港币$100；ICL V4C/V5/V6 为港币$500；CMER CLEAR-Vision 为港币$680）</strong>，惟若没有预约进行矫视需另外缴付术前检查费用。各激光及 ICL 方案亦已包含<strong>指定次数免费医生复诊（不含药水费用）、无限视光检查及指定银行信用卡 6/12 个月（ICL 为 6/12/18/24/36 个月）免息分期</strong>。",
        },
      ]
    : [
        {
          id: "fee-faq-pro2-vs-pro1",
          title: "SMILE Pro 2.0 與 SMILE Pro 1.0 有何分別？收費相差多少？",
          content:
            "兩者均採用德國 ZEISS VISUMAX 800 系統，<strong>單眼激光時間約 10 秒</strong>，微創切口約 2mm。主要分別在於 SMILE Pro 2.0 全新配置虹膜數據測量儀器與激光矯視數據平台，可在<strong>術中實時識別虹膜狀態並自動追蹤校正散光軸向（SMILE Pro 1.0 為手動追蹤）</strong>；收費方面，<strong>SMILE Pro 2.0 標準版雙眼 HK$24,600（Care 版 HK$26,350，EPS 用戶 HK$25,850）</strong>，<strong>SMILE Pro 1.0 標準版雙眼 HK$21,750（Care 版 HK$23,500，EPS 用戶 HK$23,000）</strong>。",
        },
        {
          id: "fee-faq-care-diff",
          title: "SMILE Pro Care 1.0/2.0 與標準版有甚麼分別？",
          content:
            "升級 SMILE Pro Care 較標準版<strong>加港幣$1,750（EPS 全數支付可享優惠價再減 $500）</strong>，並由 1 年內 3 次免費醫生覆診<strong>升級至 5 次</strong>，及額外包括 <strong>1 次術後眼部彩光護理</strong>；兩者均包括術前檢查費港幣$100、1 次眼睛水潤護理、眼科專科醫生檢查、增進手術及無限視光檢查。",
        },
        {
          id: "fee-faq-included",
          title: "矯視收費已包括甚麼？術前檢查費用如何計算？",
          content:
            "以上均為<strong>香港非指定醫生雙眼價錢（CMER CLEAR-Vision 人工晶體以單眼計）</strong>，已包括<strong>術前檢查費用（SMILE Pro、SMILE、LASIK、Presbyond LBV 為港幣$100；ICL V4C/V5/V6 為港幣$500；CMER CLEAR-Vision 為港幣$680）</strong>，惟若沒有預約進行矯視需另外繳付術前檢查費用。各激光及 ICL 方案亦已包含<strong>指定次數免費醫生覆診（不含藥水費用）、無限視光檢查及指定銀行信用卡 6/12 個月（ICL 為 6/12/18/24/36 個月）免息分期</strong>。",
        },
      ];

  const dict = isCn ? FAQ_ZH_CN : FAQ_ZH_HK;
  const allItems = dict.sections.flatMap((s) => s.items);
  const baseItems = FEE_FAQ_IDS.map((id) => allItems.find((item) => item.id === id))
    .filter((item): item is FAQItem => Boolean(item))
    .map((item) => ({
      ...item,
      content: emphasizeFaqContent(item.id, item.content),
    }));
  return [...feePriorityFaqs, ...baseItems];
}


