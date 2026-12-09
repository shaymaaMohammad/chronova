import type { SpecialEvent } from "../types/event.types";

export const specialEvents: SpecialEvent[] = [
  {
    id: 1,
    type: "historical",
    title: "سوريا بلا بشار الأسد",
    description: "لحظة تاريخية لن تُنسى، الساعة السادسة والثامنة عشرة دقيقة.",
    date: "2024-12-08",
    time: "06:18",
    icon: "🇸🇾",
    badge: "Historical Moment",
  },
  {
    id: 2,
    type: "memory",
    title: "لقاء الجبابرة",
    description: "اليوم اللي أعطانا فيه الكوتش كورس الـ Frontend.",
    date: "2026-06-14",
    time: "03:00",
    icon: "🏆",
    badge: "Legendary Meeting",
  },
  {
    id: 3,
    type: "birthday",
    title: "اكتشف عمرك معنا",
    description: "لحظة اكتشاف العمر الحقيقي!",
    date: "",
    time: "",
    icon: "🎂",
    badge: "Special Birthday",
  },
];
