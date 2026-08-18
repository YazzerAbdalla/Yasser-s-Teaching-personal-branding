/**
 * @fileoverview Journey timeline data array.
 * Each entry represents one milestone in Yasser's personal story.
 * Both `t` (title), `tag`, and `d` (description) are bilingual.
 */

import type { Lang } from "./i18n";

/** A single journey milestone entry */
export interface JourneyStep {
  /** Milestone title */
  t: Record<Lang, string>;
  /** Short tag label (e.g. "Curiosity") */
  tag: Record<Lang, string>;
  /** Longer description paragraph */
  d: Record<Lang, string>;
}

/** Ordered list of journey milestones — 11 chapters */
export const JOURNEY: JourneyStep[] = [
  {
    t: { en: "Middle School", ar: "المرحلة الإعدادية" },
    tag: { en: "Curiosity", ar: "الفضول" },
    d: {
      en: "Programming started as a personal interest — long before it was a subject or a career.",
      ar: "بدأت البرمجة اهتماماً شخصياً — قبل أن تكون مادة أو مهنة.",
    },
  },
  {
    t: { en: "Discovered Programming", ar: "اكتشفت البرمجة" },
    tag: { en: "Discovery", ar: "الاكتشاف" },
    d: {
      en: "I found that behind every app there's logic and code — and I wanted to understand it myself.",
      ar: "اكتشفت أن خلف كل تطبيق يوجد منطق وكود — وأردت أن أفهمه بنفسي.",
    },
  },
  {
    t: { en: "Self-Learning", ar: "التعلّم الذاتي" },
    tag: { en: "Self-learning", ar: "تعلم ذاتي" },
    d: {
      en: "YouTube, tutorials, and hands-on experiments — no syllabus, only curiosity.",
      ar: "يوتيوب ودروس وتجارب عملية — بلا منهج، فقط فضول.",
    },
  },
  {
    t: { en: "Online Resources", ar: "المصادر المفتوحة" },
    tag: { en: "Resources", ar: "المصادر" },
    d: {
      en: "Forums, documentation, and free courses became my classroom.",
      ar: "المنتديات والتوثيق والدورات المجانية أصبحت صفيّ.",
    },
  },
  {
    t: { en: "Courses & Continuous Learning", ar: "دورات وتعلّم مستمر" },
    tag: { en: "Growth", ar: "نمو" },
    d: {
      en: "Structured courses sharpened what self-study started.",
      ar: "الدورات المنظمة صقلت ما بدأه التعلّم الذاتي.",
    },
  },
  {
    t: { en: "Computer Science Degree", ar: "درجة علوم الحاسب" },
    tag: { en: "Foundations", ar: "أساسات" },
    d: {
      en: "BSc in Computer Science — Culture and Science City, Cairo (2022–2026).",
      ar: "بكالوريوس علوم الحاسب — مدينة الثقافة والعلوم، القاهرة (2022–2026).",
    },
  },
  {
    t: { en: "Real Projects", ar: "مشاريع حقيقية" },
    tag: { en: "Building", ar: "البناء" },
    d: {
      en: "Ideas turned into working software — platforms, dashboards, and APIs for real problems.",
      ar: "تحوّلت الأفكار إلى برمجيات تعمل — منصات ولوحات وواجهات لمشكلات حقيقية.",
    },
  },
  {
    t: { en: "Professional Experience", ar: "الخبرة المهنية" },
    tag: { en: "Pro work", ar: "عمل احترافي" },
    d: {
      en: "Production code, real users, and real deadlines.",
      ar: "كود في الإنتاج، مستخدمون حقيقيون، ومواعيد حقيقية.",
    },
  },
  {
    t: { en: "Backend Engineering", ar: "هندسة Backend" },
    tag: { en: "Specialisation", ar: "التخصص" },
    d: {
      en: "The invisible engine — APIs, databases, queues, and the systems that power apps.",
      ar: "المحرك الخفي — واجهات وقواعد بيانات وقوائم انتظار والأنظمة التي تشغّل التطبيقات.",
    },
  },
  {
    t: { en: "AI & Cybersecurity", ar: "الذكاء الاصطناعي والأمن" },
    tag: { en: "Exploration", ar: "استكشاف" },
    d: {
      en: "Exploring the frontier — studying and practicing at the edge of the field.",
      ar: "استكشاف ما هو جديد — دراسة وممارسة على حدود المجال.",
    },
  },
  {
    t: { en: "Teaching", ar: "التدريس" },
    tag: { en: "Purpose", ar: "هدف" },
    d: {
      en: "Sharing the path — helping the next generation discover technology the way I did.",
      ar: "مشاركة الطريق — مساعدة الجيل القادم على اكتشاف التقنية كما اكتشفتها.",
    },
  },
];
