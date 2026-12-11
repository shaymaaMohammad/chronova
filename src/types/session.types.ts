export type SessionType = "stopwatch" | "pomodoro";

export interface FocusSession {
  id: string;
  type: SessionType;
  duration: number;
  completedAt: string;
}
