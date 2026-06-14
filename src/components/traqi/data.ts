// Traqi AI — self-contained mock data, ported from the Claude Design project.
// Demo workspace: "XLNC Perfumery" (Indian D2C). Shapes mirror the original.

export type TrendPoint = {
  date: Date;
  label: string;
  revenue: number;
  spend: number;
  profit: number;
  metaSpend: number;
  googleSpend: number;
  metaRev: number;
  googleRev: number;
  organicRev: number;
  klaviyoRev: number;
  otherRev: number;
  orders: number;
  newOrders: number;
  returningOrders: number;
  visits: number;
  addToCart: number;
  checkout: number;
};

export type Campaign = {
  id: string;
  name: string;
  obj: string;
  status: "ACTIVE" | "PAUSED";
  dailyBudget: number;
  spend: number;
  revenue: number;
  platRoas: number;
  trueRoas: number;
  purchases: number;
  clicks: number;
  imp: number;
  cpa: number;
  ctr: number;
  verdict: "scale" | "kill" | "watch" | "truth" | "over";
  delta: number;
  bucket: string;
  ch?: string;
};

const today = new Date("2026-05-26");
const seed = (n: number) => Math.abs(((Math.sin(n * 12.9898) * 43758.5453) % 1));
const fmt = (d: Date) =>
  `${d.getDate()} ${d.toLocaleString("en", { month: "short" })}`;

const days: Date[] = [];
for (let i = 89; i >= 0; i--) {
  const d = new Date(today);
  d.setDate(d.getDate() - i);
  days.push(d);
}

const trend: TrendPoint[] = days.map((d, i) => {
  const wknd = d.getDay() === 0 || d.getDay() === 6 ? 1.18 : 1;
  const growth = 1 + (i / 90) * 0.18;
  const base = 55000 * growth + Math.sin(i * 0.4) * 12000 + seed(i) * 8000;
  const revenue = Math.round(base * wknd);
  const spend = Math.round((base * 0.28 + seed(i + 5) * 3000) * wknd);
  const metaSpend = Math.round(spend * 0.72);
  const googleSpend = spend - metaSpend;
  const metaRev = Math.round(revenue * 0.42);
  const googleRev = Math.round(revenue * 0.18);
  const organicRev = Math.round(revenue * 0.22);
  const klaviyoRev = Math.round(revenue * 0.12);
  const otherRev = revenue - metaRev - googleRev - organicRev - klaviyoRev;
  const orders = Math.round(revenue / 1450);
  const newOrders = Math.round(orders * 0.62);
  return {
    date: d,
    label: fmt(d),
    revenue,
    spend,
    profit: revenue - spend,
    metaSpend,
    googleSpend,
    metaRev,
    googleRev,
    organicRev,
    klaviyoRev,
    otherRev,
    orders,
    newOrders,
    returningOrders: orders - newOrders,
    visits: Math.round(spend / 2.91 + 4200 + seed(i + 9) * 1800),
    addToCart: Math.round(orders * 4.2 + seed(i + 3) * 60),
    checkout: Math.round(orders * 1.6 + seed(i + 7) * 12),
  };
});

type Sum = ReturnType<typeof emptySum>;
function emptySum() {
  return {
    revenue: 0,
    spend: 0,
    profit: 0,
    orders: 0,
    newOrders: 0,
    returningOrders: 0,
    visits: 0,
    metaRev: 0,
    googleRev: 0,
    organicRev: 0,
    klaviyoRev: 0,
    otherRev: 0,
  };
}
export function sumRange(window: TrendPoint[]): Sum {
  return window.reduce((a, b) => {
    a.revenue += b.revenue;
    a.spend += b.spend;
    a.profit += b.profit;
    a.orders += b.orders;
    a.newOrders += b.newOrders;
    a.returningOrders += b.returningOrders;
    a.visits += b.visits;
    a.metaRev += b.metaRev;
    a.googleRev += b.googleRev;
    a.organicRev += b.organicRev;
    a.klaviyoRev += b.klaviyoRev;
    a.otherRev += b.otherRev;
    return a;
  }, emptySum());
}

const today_d = trend[trend.length - 1];
const yesterday_d = trend[trend.length - 2];

const metaCampaigns: Campaign[] = [
  { id: "c1", name: "UM_Sales_Signature_ABO_11/4/26", obj: "Sales", status: "ACTIVE", dailyBudget: 1500, spend: 52107, revenue: 170220, platRoas: 3.96, trueRoas: 3.26, purchases: 19, clicks: 23316, imp: 881216, cpa: 2742, ctr: 2.65, verdict: "over", delta: 0.227, bucket: "budget_reallocation" },
  { id: "c2", name: "DS_BYOB_Image_CBO_29/3/26", obj: "Catalog", status: "ACTIVE", dailyBudget: 800, spend: 24202, revenue: 88485, platRoas: 3.82, trueRoas: 0.0, purchases: 7, clicks: 6114, imp: 159179, cpa: 3457, ctr: 3.84, verdict: "over", delta: 1.0, bucket: "underperforming" },
  { id: "c3", name: "UM_Retarget_Pur_17/7", obj: "Retarget", status: "ACTIVE", dailyBudget: 500, spend: 13100, revenue: 63036, platRoas: 4.81, trueRoas: 5.73, purchases: 10, clicks: 3510, imp: 102423, cpa: 1310, ctr: 3.43, verdict: "scale", delta: -0.191, bucket: "optimization" },
  { id: "c4", name: "DS_Catalogads_29/3", obj: "Catalog", status: "ACTIVE", dailyBudget: 600, spend: 13059, revenue: 52890, platRoas: 4.05, trueRoas: 2.82, purchases: 6, clicks: 3908, imp: 110514, cpa: 2176, ctr: 3.54, verdict: "over", delta: 0.3, bucket: "budget_reallocation" },
  { id: "c5", name: "DS_Creativetest_Scale_CBO_28/4/26", obj: "CreativeT", status: "ACTIVE", dailyBudget: 400, spend: 7273, revenue: 27274, platRoas: 3.75, trueRoas: 2.46, purchases: 3, clicks: 4586, imp: 125164, cpa: 2424, ctr: 3.66, verdict: "watch", delta: 0.34, bucket: "copy_issue" },
  { id: "c6", name: "UM_Sales_Bogosales_ABO_10/4/26", obj: "Sales", status: "ACTIVE", dailyBudget: 500, spend: 7077, revenue: 14093, platRoas: 1.99, trueRoas: 0.0, purchases: 0, clicks: 1341, imp: 34191, cpa: 0, ctr: 3.92, verdict: "kill", delta: 1.0, bucket: "underperforming" },
  { id: "c7", name: "UM_Sales_CreativeTest_ABO_2/4/26", obj: "CreativeT", status: "PAUSED", dailyBudget: 300, spend: 6315, revenue: 11052, platRoas: 1.75, trueRoas: 2.32, purchases: 3, clicks: 1005, imp: 63755, cpa: 2105, ctr: 1.58, verdict: "truth", delta: -0.326, bucket: "copy_issue" },
];

const googleCampaigns: Campaign[] = [
  { id: "g1", name: "PMAX_Wedding_Collections", obj: "PMAX", status: "ACTIVE", dailyBudget: 1200, spend: 18430, revenue: 64200, platRoas: 3.48, trueRoas: 3.71, purchases: 42, clicks: 8910, imp: 421300, cpa: 438, ctr: 2.11, verdict: "scale", delta: -0.07, bucket: "optimization" },
  { id: "g2", name: "Search_Brand_XLNC", obj: "Search", status: "ACTIVE", dailyBudget: 300, spend: 4210, revenue: 38800, platRoas: 9.21, trueRoas: 1.2, purchases: 24, clicks: 3210, imp: 24500, cpa: 175, ctr: 13.1, verdict: "over", delta: 0.87, bucket: "budget_reallocation" },
  { id: "g3", name: "Search_NonBrand_Perfume", obj: "Search", status: "ACTIVE", dailyBudget: 800, spend: 11200, revenue: 18900, platRoas: 1.69, trueRoas: 1.42, purchases: 11, clicks: 5320, imp: 188000, cpa: 1018, ctr: 2.83, verdict: "watch", delta: 0.16, bucket: "copy_issue" },
  { id: "g4", name: "Shopping_BestSellers", obj: "Shopping", status: "ACTIVE", dailyBudget: 700, spend: 7800, revenue: 32100, platRoas: 4.12, trueRoas: 3.88, purchases: 21, clicks: 6210, imp: 142000, cpa: 371, ctr: 4.37, verdict: "scale", delta: -0.06, bucket: "optimization" },
  { id: "g5", name: "PMAX_Cold_Test_05/5", obj: "PMAX", status: "ACTIVE", dailyBudget: 400, spend: 5400, revenue: 8200, platRoas: 1.52, trueRoas: 0.0, purchases: 0, clicks: 2100, imp: 98000, cpa: 0, ctr: 2.14, verdict: "kill", delta: 1.0, bucket: "underperforming" },
  { id: "g6", name: "Display_Remarketing", obj: "Display", status: "ACTIVE", dailyBudget: 200, spend: 3100, revenue: 9420, platRoas: 3.04, trueRoas: 2.91, purchases: 6, clicks: 4520, imp: 512000, cpa: 516, ctr: 0.88, verdict: "truth", delta: -0.04, bucket: "optimization" },
];

export const klaviyoFlows = [
  { id: "k1", name: "Welcome Series", type: "Flow", sends: 14200, opens: 5840, clicks: 892, revenue: 38400, cvr: 0.063, status: "ACTIVE" },
  { id: "k2", name: "Abandoned Cart", type: "Flow", sends: 8920, opens: 3120, clicks: 521, revenue: 24800, cvr: 0.058, status: "ACTIVE" },
  { id: "k3", name: "Post-Purchase", type: "Flow", sends: 6210, opens: 2480, clicks: 410, revenue: 12400, cvr: 0.066, status: "ACTIVE" },
  { id: "k4", name: "Diwali Drop Tease", type: "Campaign", sends: 42100, opens: 14210, clicks: 1820, revenue: 89200, cvr: 0.043, status: "SENT" },
  { id: "k5", name: "Wedding Edit May", type: "Campaign", sends: 38400, opens: 11200, clicks: 1310, revenue: 64800, cvr: 0.049, status: "SENT" },
  { id: "k6", name: "VIP Early Access", type: "Campaign", sends: 9200, opens: 4810, clicks: 920, revenue: 41200, cvr: 0.1, status: "SENT" },
];

const buildFatigue = (peak: number, decay: number) =>
  Array.from({ length: 30 }, (_, i) => {
    const t = i / 29;
    const rise = Math.min(1, t / 0.2);
    const fall = i > 6 ? Math.exp(-decay * (i - 6)) : 1;
    return peak * rise * fall * (0.9 + seed(i) * 0.2);
  });

export type Creative = {
  id: string;
  name: string;
  type: "video" | "image";
  duration: number;
  hook: number;
  hold: number;
  ctr: number;
  spend: number;
  roas: number;
  purchases: number;
  tags: string[];
  fatigue: number[];
  status: string;
  fatigueWarning?: boolean;
};

export const creatives: Creative[] = [
  { id: "cr1", name: "Hook_GoldenHour_v3", type: "video", duration: 24, hook: 71, hold: 39, ctr: 3.84, spend: 18420, roas: 4.21, purchases: 11, tags: ["UGC", "Face", "Hook<2s", "Voice-over"], fatigue: buildFatigue(4.21, 0.04), status: "ACTIVE" },
  { id: "cr2", name: "BYOB_Carousel_5x", type: "image", duration: 0, hook: 0, hold: 0, ctr: 3.42, spend: 14200, roas: 3.78, purchases: 8, tags: ["Carousel", "Product", "Price"], fatigue: buildFatigue(3.78, 0.03), status: "ACTIVE" },
  { id: "cr3", name: "Wedding_Story_15s", type: "video", duration: 15, hook: 64, hold: 42, ctr: 2.91, spend: 12100, roas: 3.96, purchases: 9, tags: ["Story", "Music", "Lifestyle"], fatigue: buildFatigue(3.96, 0.05), status: "ACTIVE" },
  { id: "cr4", name: "Founder_Q&A_45s", type: "video", duration: 45, hook: 58, hold: 31, ctr: 2.21, spend: 9210, roas: 2.84, purchases: 5, tags: ["Founder", "Talking-head", "Story"], fatigue: buildFatigue(2.84, 0.08), status: "ACTIVE", fatigueWarning: true },
  { id: "cr5", name: "StaticPrice_28pc", type: "image", duration: 0, hook: 0, hold: 0, ctr: 2.04, spend: 7100, roas: 2.41, purchases: 4, tags: ["Static", "Text-heavy", "Price"], fatigue: buildFatigue(2.41, 0.1), status: "ACTIVE", fatigueWarning: true },
  { id: "cr6", name: "Bottle_TopDown_v2", type: "video", duration: 18, hook: 55, hold: 27, ctr: 2.78, spend: 6900, roas: 2.66, purchases: 4, tags: ["Product-only", "No-face", "Loop"], fatigue: buildFatigue(2.66, 0.06), status: "ACTIVE" },
  { id: "cr7", name: "Bestie_Reaction_UGC", type: "video", duration: 21, hook: 78, hold: 48, ctr: 4.42, spend: 5200, roas: 5.11, purchases: 6, tags: ["UGC", "Two-faces", "Reaction", "Hook<2s"], fatigue: buildFatigue(5.11, 0.02), status: "ACTIVE" },
  { id: "cr8", name: "Heritage_Slow_30s", type: "video", duration: 30, hook: 42, hold: 18, ctr: 1.21, spend: 4100, roas: 1.42, purchases: 1, tags: ["Slow", "Cinematic", "No-text"], fatigue: buildFatigue(1.42, 0.12), status: "ACTIVE", fatigueWarning: true },
  { id: "cr9", name: "Diwali_Limited_Drop", type: "image", duration: 0, hook: 0, hold: 0, ctr: 3.11, spend: 3800, roas: 3.42, purchases: 3, tags: ["Static", "Festival", "Urgency"], fatigue: buildFatigue(3.42, 0.04), status: "ACTIVE" },
  { id: "cr10", name: "Customer_Voice_Note", type: "video", duration: 11, hook: 69, hold: 51, ctr: 3.91, spend: 3200, roas: 4.62, purchases: 4, tags: ["UGC", "Audio-only", "Testimonial"], fatigue: buildFatigue(4.62, 0.03), status: "ACTIVE" },
  { id: "cr11", name: "Collection_Catalog_GIF", type: "video", duration: 6, hook: 48, hold: 36, ctr: 2.34, spend: 2900, roas: 2.18, purchases: 2, tags: ["GIF", "Loop", "No-text"], fatigue: buildFatigue(2.18, 0.05), status: "ACTIVE" },
  { id: "cr12", name: "ScentReveal_BeforeAfter", type: "image", duration: 0, hook: 0, hold: 0, ctr: 2.81, spend: 2400, roas: 3.04, purchases: 3, tags: ["Static", "Before-after"], fatigue: buildFatigue(3.04, 0.04), status: "ACTIVE" },
];

export type Journey = {
  id: string;
  email: string;
  total: number;
  lastClick: string;
  firstClick: string;
  method: string;
  touches: string[];
  time: string;
  isNew: boolean;
};

export const journeys: Journey[] = [
  { id: "8373698232620", email: "baijulshah09@gmail.com", total: 1547, lastClick: "Meta", firstClick: "Meta", method: "cookie", touches: ["meta", "meta", "direct"], time: "25 May, 11:36 pm", isNew: true },
  { id: "8373685027116", email: "iamjashanpreet@gmail.com", total: 448, lastClick: "Google", firstClick: "Meta", method: "cookie", touches: ["meta", "google", "direct"], time: "25 May, 11:28 pm", isNew: true },
  { id: "8373606809900", email: "harijanramyasri34@gmail.com", total: 998, lastClick: "Meta", firstClick: "Meta", method: "fingerprint", touches: ["meta", "direct"], time: "25 May, 10:40 pm", isNew: false },
  { id: "8372900299052", email: "sarmiesarmie@gmail.com", total: 1497, lastClick: "Klaviyo", firstClick: "Google", method: "landing_site", touches: ["google", "klaviyo", "direct"], time: "25 May, 12:41 pm", isNew: false },
  { id: "8372893810988", email: "arnavaz2310@gmail.com", total: 748, lastClick: "Direct", firstClick: "Direct", method: "direct", touches: ["direct"], time: "25 May, 12:34 pm", isNew: true },
  { id: "8372880736556", email: "niloofarsultana439@gmail.co", total: 898, lastClick: "Meta", firstClick: "Meta", method: "cookie", touches: ["meta", "meta", "direct"], time: "25 May, 12:16 pm", isNew: false },
  { id: "8372861632812", email: "Mahirajawat@gmail.com", total: 2362, lastClick: "Organic", firstClick: "Organic", method: "landing_site", touches: ["organic", "direct"], time: "25 May, 11:52 am", isNew: false },
  { id: "8372852228396", email: "pratikthakor0017@gmail.com", total: 698, lastClick: "Meta", firstClick: "Google", method: "cookie", touches: ["google", "meta", "direct"], time: "25 May, 11:40 am", isNew: true },
  { id: "8372808417580", email: "kp725334@gmail.com", total: 998, lastClick: "Meta", firstClick: "Meta", method: "cookie", touches: ["meta", "direct"], time: "25 May, 10:55 am", isNew: false },
  { id: "8372798554412", email: "tamangsuraksha55@gmail.com", total: 1797, lastClick: "TikTok", firstClick: "Meta", method: "cookie", touches: ["meta", "tiktok", "direct"], time: "25 May, 10:42 am", isNew: true },
  { id: "8372791116076", email: "mansiwaghmare0301@gmail.com", total: 648, lastClick: "Klaviyo", firstClick: "Klaviyo", method: "cookie", touches: ["email", "direct"], time: "25 May, 10:31 am", isNew: false },
  { id: "8372788222191", email: "rohan.gupta92@gmail.com", total: 2199, lastClick: "Meta", firstClick: "Google", method: "cookie", touches: ["google", "direct", "meta", "direct"], time: "25 May, 10:18 am", isNew: false },
];

export const channelRollup = [
  { ch: "meta", name: "Meta", revenue: today_d.metaRev, orders: Math.round(today_d.orders * 0.41), color: "#1877F2" },
  { ch: "google", name: "Google", revenue: today_d.googleRev, orders: Math.round(today_d.orders * 0.18), color: "#FBBC05" },
  { ch: "organic", name: "Organic", revenue: today_d.organicRev, orders: Math.round(today_d.orders * 0.18), color: "#0F8A4D" },
  { ch: "email", name: "Klaviyo", revenue: today_d.klaviyoRev, orders: Math.round(today_d.orders * 0.13), color: "#DB7093" },
  { ch: "direct", name: "Direct", revenue: Math.round(today_d.otherRev * 0.6), orders: Math.round(today_d.orders * 0.07), color: "#6C6C75" },
  { ch: "tiktok", name: "TikTok", revenue: Math.round(today_d.otherRev * 0.4), orders: Math.round(today_d.orders * 0.03), color: "#25F4EE" },
];

export const audit = {
  id: 314,
  score: 68,
  verdict: "Needs Attention",
  window: "Last 7 days",
  runAt: "26 May 2026, 09:14 am",
  summary:
    "Account has solid retargeting and shopping performance, but 3 prospecting campaigns are inflating ROAS. Email is a hidden profit driver — increase Klaviyo budget.",
  headline: { spend: 159130, tracked: 380200, platformClaims: 540400, gap: 160200 },
  buckets: {
    underperforming: [
      { id: "c2", name: "DS_BYOB_Image_CBO_29/3/26", ch: "Meta", spend: 24202, reason: "0 tracked purchases on ₹24.2k spend", recommendation: "Kill" },
      { id: "c6", name: "UM_Sales_Bogosales_ABO_10/4/26", ch: "Meta", spend: 7077, reason: "1.99× platform, 0 tracked purchases", recommendation: "Kill" },
      { id: "g5", name: "PMAX_Cold_Test_05/5", ch: "Google", spend: 5400, reason: "1.52× ROAS over 7 days, far below benchmark", recommendation: "Kill" },
    ],
    budget_reallocation: [
      { id: "c1", name: "UM_Sales_Signature_ABO_11/4/26", ch: "Meta", spend: 52107, reason: "Platform claims 3.96×, Traqi tracks 3.26×", recommendation: "Reduce 20%" },
      { id: "g2", name: "Search_Brand_XLNC", ch: "Google", spend: 4210, reason: "9.21× platform vs 1.20× true (incremental)", recommendation: "Cap budget" },
      { id: "c4", name: "DS_Catalogads_29/3", ch: "Meta", spend: 13059, reason: "30% inflation gap", recommendation: "Reduce 15%" },
    ],
    copy_issue: [
      { id: "c5", name: "DS_Creativetest_Scale_CBO_28/4/26", ch: "Meta", spend: 7273, reason: "CTR 3.66% but hold rate dropped 38% wk/wk", recommendation: "Refresh hook" },
      { id: "g3", name: "Search_NonBrand_Perfume", ch: "Google", spend: 11200, reason: "1.69× ROAS — ad copy not converting", recommendation: "A/B test 3 headlines" },
    ],
    optimization: [
      { id: "c3", name: "UM_Retarget_Pur_17/7", ch: "Meta", spend: 13100, reason: "True ROAS 5.73× — under-funded", recommendation: "Scale 2× budget" },
      { id: "g1", name: "PMAX_Wedding_Collections", ch: "Google", spend: 18430, reason: "True ROAS 3.71× and rising", recommendation: "Increase by 30%" },
      { id: "g4", name: "Shopping_BestSellers", ch: "Google", spend: 7800, reason: "Steady 3.88× — proven", recommendation: "Increase by 25%" },
    ],
  },
};

export const auditHistory = [
  { date: "2026-05-26", score: 68, verdict: "Needs Attention" },
  { date: "2026-05-19", score: 71, verdict: "Healthy" },
  { date: "2026-05-12", score: 64, verdict: "Needs Attention" },
  { date: "2026-05-05", score: 73, verdict: "Healthy" },
  { date: "2026-04-28", score: 69, verdict: "Needs Attention" },
  { date: "2026-04-21", score: 62, verdict: "At Risk" },
  { date: "2026-04-14", score: 58, verdict: "At Risk" },
  { date: "2026-04-07", score: 65, verdict: "Needs Attention" },
];

export const cohorts = [
  { label: "Feb 2026", size: 412, retention: [100, 28, 19, 14, 12, 10, 9, 9] },
  { label: "Mar 2026", size: 386, retention: [100, 31, 22, 17, 14, 12, 11, null] },
  { label: "Apr 2026", size: 524, retention: [100, 34, 24, 18, 15, 13, null, null] },
  { label: "May 2026", size: 318, retention: [100, 36, 25, 19, null, null, null, null] },
];

export const cohortLtv = [
  { ch: "Meta", newOrders: 412, cac: 612, day7Rev: 145, day30Rev: 380, day60Rev: 612, day90Rev: 824, paybackDays: 60 },
  { ch: "Google", newOrders: 218, cac: 438, day7Rev: 210, day30Rev: 412, day60Rev: 580, day90Rev: 712, paybackDays: 32 },
  { ch: "Klaviyo", newOrders: 142, cac: 0, day7Rev: 98, day30Rev: 280, day60Rev: 484, day90Rev: 720, paybackDays: 0 },
  { ch: "Organic", newOrders: 384, cac: 0, day7Rev: 168, day30Rev: 320, day60Rev: 524, day90Rev: 740, paybackDays: 0 },
  { ch: "TikTok", newOrders: 64, cac: 521, day7Rev: 124, day30Rev: 312, day60Rev: 488, day90Rev: 648, paybackDays: 48 },
];

export const hod = trend.slice(-7).map((d) =>
  Array.from({ length: 24 }, (_, h) => {
    const peakEvening = Math.exp(-Math.pow((h - 21) / 3, 2)) * 1.6;
    const peakAfternoon = Math.exp(-Math.pow((h - 14) / 3, 2)) * 0.9;
    const morningDip = Math.exp(-Math.pow((h - 5) / 3, 2)) * 0.1;
    const noise = 0.7 + seed(h + d.date.getDate()) * 0.6;
    const factor = (peakEvening + peakAfternoon + morningDip + 0.3) * noise;
    const rev = Math.round((d.revenue / 24) * factor);
    const spend = Math.round((d.spend / 24) * factor * 0.9);
    return { hour: h, rev, spend, roas: spend > 0 ? rev / spend : 0 };
  })
);

export const dailySnapshot = {
  win: {
    headline: "Retargeting hit 5.73× ROAS",
    body: "UM_Retarget_Pur_17/7 had its best day in 30 days. ₹13.1k spend → ₹75k tracked revenue.",
  },
  risk: {
    headline: "3 campaigns inflating ROAS by 34%",
    body: "Meta is over-reporting on prospecting. The platform-vs-tracked gap is widening for the 4th day.",
  },
  recommendation: {
    headline: "Move ₹24.2k from Catalog to Retargeting",
    body: "Projected lift: +₹45k revenue this week. Confidence 94%. One-tap apply.",
  },
};

// Derived profit / payment model (literal figures from the design project)
export const profit = {
  netMer: 1.42,
  grossProfit: 1_184_000,
  rtoLoss: 204_000,
  cogsPct: 0.38,
};
export const payment = { blendedRto: 0.26, codRto: 0.31, prepaidRto: 0.06, codShare: 0.58 };

// Products (Profit & Shopify)
export const products = [
  { name: "Essence of Bali", sku: "EOB-50", price: 1499, units: 312, revenue: 467688, returns: 0.09, margin: 0.58 },
  { name: "Elite Edition Set", sku: "EE-SET", price: 2499, units: 188, revenue: 469812, returns: 0.14, margin: 0.52 },
  { name: "Adonis", sku: "ADO-50", price: 1299, units: 276, revenue: 358524, returns: 0.11, margin: 0.61 },
  { name: "Niche Oud", sku: "NO-30", price: 1899, units: 142, revenue: 269658, returns: 0.08, margin: 0.55 },
  { name: "Royal Musk", sku: "RM-50", price: 1199, units: 198, revenue: 237402, returns: 0.21, margin: 0.49 },
  { name: "Discover My Scent", sku: "DMS-KIT", price: 699, units: 421, revenue: 294279, returns: 0.06, margin: 0.44 },
];

// Customer segments
export const segments = [
  { name: "Wedding shoppers", count: 1840, ltv: 4200, share: 0.31, aov: 2210, color: "#6D4AFF" },
  { name: "Gifting", count: 1320, ltv: 2100, share: 0.22, aov: 1480, color: "#1FB6C9" },
  { name: "Self-treat regulars", count: 980, ltv: 5800, share: 0.16, aov: 1320, color: "#EC5B9E" },
  { name: "One-time COD", count: 1560, ltv: 720, share: 0.26, aov: 980, color: "#F2A33C" },
  { name: "VIP / wholesale", count: 310, ltv: 18400, share: 0.05, aov: 6200, color: "#4F6BED" },
];

export const alerts = [
  { id: "a1", sev: "bad", title: "DS_BYOB inflating ROAS", body: "Platform claims 3.82× but Traqi tracks 0 purchases on ₹24.2k spend.", when: "12m ago", channel: "Meta" },
  { id: "a2", sev: "warn", title: "RTO spike on COD orders", body: "COD return rate hit 34% yesterday (vs 31% 7-day avg). ₹8.2k at risk.", when: "1h ago", channel: "Shopify" },
  { id: "a3", sev: "good", title: "Retargeting best day in 30d", body: "UM_Retarget_Pur_17/7 returned 5.73× true ROAS today.", when: "2h ago", channel: "Meta" },
  { id: "a4", sev: "warn", title: "Creative fatigue: Founder_Q&A_45s", body: "Hold rate dropped 38% week-over-week. Refresh recommended.", when: "5h ago", channel: "Creative" },
  { id: "a5", sev: "accent", title: "Pixel event drop on /checkout", body: "InitiateCheckout events down 12% — verify pixel firing.", when: "Yesterday", channel: "Tracking" },
];

export const alertRules = [
  { id: "r1", name: "ROAS inflation > 25%", scope: "All Meta campaigns", channel: "WhatsApp + Email", active: true },
  { id: "r2", name: "Daily spend > ₹2,000 / campaign", scope: "All campaigns", channel: "WhatsApp", active: true },
  { id: "r3", name: "RTO rate > 30%", scope: "COD orders", channel: "WhatsApp", active: true },
  { id: "r4", name: "Creative hold-rate drop > 30%", scope: "Active creatives", channel: "Email", active: false },
  { id: "r5", name: "Pixel event drop > 10%", scope: "Tracking", channel: "WhatsApp + Email", active: true },
];

export const reports = [
  { id: "rep1", name: "Daily Profit Digest", schedule: "Every day · 9:00 am", format: "WhatsApp + PDF", owner: "You", last: "Today, 9:00 am" },
  { id: "rep2", name: "Weekly Channel Review", schedule: "Mon · 8:00 am", format: "PDF", owner: "You", last: "26 May" },
  { id: "rep3", name: "Creative Fatigue Report", schedule: "Wed · 10:00 am", format: "Email", owner: "Media team", last: "21 May" },
  { id: "rep4", name: "Monthly Board Deck", schedule: "1st · 9:00 am", format: "PDF", owner: "You", last: "1 May" },
];

export const integrations = [
  { name: "Meta Ads", status: "connected", detail: "act_… · synced 2m ago", color: "#1877F2" },
  { name: "Google Ads", status: "connected", detail: "XLNC… · synced 4m ago", color: "#FBBC05" },
  { name: "Shopify", status: "connected", detail: "xlncperfumery.in · live", color: "#95BF47" },
  { name: "Klaviyo", status: "connected", detail: "Account synced", color: "#DB7093" },
  { name: "TikTok Ads", status: "available", detail: "Not connected", color: "#25F4EE" },
  { name: "WhatsApp (Interakt)", status: "connected", detail: "Alerts enabled", color: "#25D366" },
];

const allCampaigns: Campaign[] = [
  ...metaCampaigns.map((c) => ({ ...c, ch: "Meta" })),
  ...googleCampaigns.map((c) => ({ ...c, ch: "Google" })),
];

export const TRAQI = {
  days,
  trend,
  today: today_d,
  yesterday: yesterday_d,
  last7: sumRange(trend.slice(-7)),
  last30: sumRange(trend.slice(-30)),
  last90: sumRange(trend.slice(-90)),
  metaCampaigns,
  googleCampaigns,
  allCampaigns,
  klaviyoFlows,
  creatives,
  journeys,
  channelRollup,
  audit,
  auditHistory,
  cohorts,
  cohortLtv,
  hod,
  dailySnapshot,
  profit,
  payment,
  products,
  segments,
  alerts,
  alertRules,
  reports,
  integrations,
};

export { metaCampaigns, googleCampaigns, allCampaigns, trend };
export const channelColors: Record<string, string> = {
  meta: "#1877F2",
  google: "#FBBC05",
  shopify: "#95BF47",
  organic: "#119C57",
  email: "#DB7093",
  klaviyo: "#DB7093",
  tiktok: "#25F4EE",
  direct: "#6C6C75",
};
