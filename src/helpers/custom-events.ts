import type { SpecialEvent } from "../types/event.types";

const STORAGE_KEY = "chronova-custom-events";

export const getCustomEvents = (): SpecialEvent[] => {
  try {
    const storedEvents = localStorage.getItem(STORAGE_KEY);

    if (!storedEvents) {
      return [];
    }

    const parsedEvents: unknown = JSON.parse(storedEvents);

    if (!Array.isArray(parsedEvents)) {
      return [];
    }

    return parsedEvents.filter(
      (event): event is SpecialEvent =>
        event !== null &&
        typeof event === "object" &&
        typeof event.id === "number" &&
        event.type === "custom" &&
        typeof event.title === "string" &&
        typeof event.description === "string" &&
        typeof event.date === "string" &&
        typeof event.time === "string" &&
        typeof event.icon === "string" &&
        typeof event.badge === "string",
    );
  } catch {
    return [];
  }
};

export const saveCustomEvent = (event: SpecialEvent): void => {
  if (event.type !== "custom") {
    return;
  }

  const events = getCustomEvents();

  const updatedEvents = [
    ...events.filter((item) => item.id !== event.id),
    event,
  ];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEvents));
};

export const deleteCustomEvent = (eventId: number): void => {
  const events = getCustomEvents();

  const updatedEvents = events.filter((event) => event.id !== eventId);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEvents));
};
