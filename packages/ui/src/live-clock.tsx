"use client";

import { useEffect, useState } from "react";

const zones = {
  WIB: "Asia/Jakarta",
  WITA: "Asia/Makassar",
  WIT: "Asia/Jayapura",
} as const;

export type LiveClockProps = { zone?: keyof typeof zones };

export function LiveClock({ zone = "WITA" }: LiveClockProps) {
  const [time, setTime] = useState<string>();
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: zones[zone],
      hourCycle: "h23",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [zone]);

  return (
    <span className="logos-live-clock">
      <time dateTime={time}>{time ?? "--:--:--"}</time>
      <small>{zone}</small>
    </span>
  );
}
