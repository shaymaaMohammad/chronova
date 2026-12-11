export function getStartOfDay(date: Date): Date {
  const start = new Date(date);

  start.setHours(0, 0, 0, 0);

  return start;
}

export function getNextDayStart(date: Date): Date {
  const nextDay = getStartOfDay(date);

  nextDay.setDate(nextDay.getDate() + 1);

  return nextDay;
}

export function getDateKey(date: Date): string {
  return [date.getFullYear(), date.getMonth(), date.getDate()].join("-");
}

export function getLastSevenDays(referenceDate = new Date()): Date[] {
  return Array.from({ length: 7 }, (_, index) => {
    const date = getStartOfDay(referenceDate);

    date.setDate(date.getDate() - (6 - index));

    return date;
  });
}
