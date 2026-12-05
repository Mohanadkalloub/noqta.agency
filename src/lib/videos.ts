import type { Locale } from "@/i18n/config";

// Published Noqta shorts on YouTube. To add a video, add its YouTube ID here (newest first).
export type VideoTopic = "money" | "marketing";

export type Video = {
  id: string;
  topic: VideoTopic;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
};

export const videos: Video[] = [
  {
    id: "ihl_5FFZaFE",
    topic: "money",
    title: { ar: "كيف تقسم راتبك؟", en: "How should you split your salary?" },
    subtitle: { ar: "أذكى طريقة بـ 30 ثانية", en: "The smartest method in 30 seconds" },
  },
  {
    id: "v6CZAxQtjL0",
    topic: "money",
    title: { ar: "وين تحط ادخارك؟", en: "Where should your savings go?" },
    subtitle: { ar: "غلطتين بتضيّع فلوسك", en: "Two mistakes that waste your money" },
  },
  {
    id: "_b9afFOTIko",
    topic: "marketing",
    title: { ar: "«ربحت آيفون»… مش صدفة؟", en: "“You won an iPhone”… really?" },
    subtitle: { ar: "كيف بيصطادوك برسالة جائزة", en: "How a prize message hooks you" },
  },
  {
    id: "KyyVgrY6mCQ",
    topic: "marketing",
    title: { ar: "كان 200… صار 99", en: "Was 200… now 99" },
    subtitle: { ar: "خدعة المرساة", en: "The anchoring trick" },
  },
  {
    id: "3vU1aCkokAs",
    topic: "marketing",
    title: { ar: "ليش الحجم الوسط موجود؟", en: "Why does the medium size exist?" },
    subtitle: { ar: "خدعة الطُّعم", en: "The decoy trick" },
  },
  {
    id: "tCRxTC1eJRI",
    topic: "marketing",
    title: { ar: "بعشرة شيكل… 350 دقيقة زيادة؟", en: "350 more minutes for just 10?" },
    subtitle: { ar: "خدعة الباقات", en: "The bundle trick" },
  },
];
