import { useEffect, useState } from "react";

function formatTime(timeZone: string, withZone: boolean) {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-PH", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(now);

  if (!withZone) return time;

  const zone =
    new Intl.DateTimeFormat("en-PH", { timeZone, timeZoneName: "shortOffset" })
      .formatToParts(now)
      .find((part) => part.type === "timeZoneName")?.value ?? "";

  return `${time} · ${zone}`;
}

/** Displays the current time in the given IANA time zone, refreshed every 20s. */
export function useLocalTime(timeZone: string, withZone = false) {
  const [label, setLabel] = useState(() => formatTime(timeZone, withZone));

  useEffect(() => {
    const update = () => setLabel(formatTime(timeZone, withZone));
    const id = window.setInterval(update, 20_000);
    return () => window.clearInterval(id);
  }, [timeZone, withZone]);

  return label;
}
