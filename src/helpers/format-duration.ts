export function formatDuration(duration: number) {
  const totalMinutes = Math.floor(Math.max(0, duration) / 60000);

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }

  return `${minutes}m`;
}

export function formatTimer(time: number) {
  const totalCentiseconds = Math.floor(Math.max(0, time) / 10);

  const centiseconds = totalCentiseconds % 100;

  const totalSeconds = Math.floor(totalCentiseconds / 100);

  const seconds = totalSeconds % 60;

  const totalMinutes = Math.floor(totalSeconds / 60);

  const minutes = totalMinutes % 60;

  const hours = Math.floor(totalMinutes / 60);

  const formattedTime = [
    String(hours).padStart(2, "0"),
    String(minutes).padStart(2, "0"),
    String(seconds).padStart(2, "0"),
  ].join(":");

  return `${formattedTime}.${String(centiseconds).padStart(2, "0")}`;
}
