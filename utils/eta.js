// ETA formula preserved unchanged from the original prototype:
// position in queue x department's average service time.
export function calculateEtaMinutes(positionInQueue, baseWaitMinutes) {
  if (positionInQueue <= 0) return 0;
  return positionInQueue * baseWaitMinutes;
}

export function formatEta(minutes) {
  if (minutes <= 0) return "You're up next";
  if (minutes < 60) return `~${minutes} min`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `~${hrs}h ${mins}m` : `~${hrs}h`;
}
