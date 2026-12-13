export function timeAgo(dateInput: number) {
  const seconds = Math.floor((Date.now() - new Date(dateInput).getTime()) / 1000);

  if (seconds < 5) return "just now";
  if (seconds < 60) return `${seconds}s ago`;

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;

  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;

  const years = Math.floor(days / 365);
  return `${years}y ago`;
}

// Usage examples:
const threeHoursAgo = Date.now() - 3 * 60 * 60 * 1000;
console.log(timeAgo(threeHoursAgo)); // "3h ago"
console.log(timeAgo("2026-12-13T14:35:00Z")); // Works with ISO strings and Date objects
