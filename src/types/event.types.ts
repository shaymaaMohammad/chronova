export type SpecialEventType = "historical" | "memory" | "birthday" | "custom";

export interface SpecialEvent {
  id: number;
  type: SpecialEventType;
  title: string;
  description: string;
  date: string;
  time: string;
  icon: string;
  badge: string;
}
