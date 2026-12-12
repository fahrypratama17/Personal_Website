"use client";

import { useSyncExternalStore } from "react";

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Jakarta",
});

const subscribeClock = (cb: () => void) => {
  const id = setInterval(cb, 15_000);

  return () => clearInterval(id);
};

const getSnapshot = () => timeFormat.format(new Date());

const getServerSnapshot = () => "--:--";

export const useGrid = () => {
  const time = useSyncExternalStore(
    subscribeClock,
    getSnapshot,
    getServerSnapshot,
  );

  return { time };
};
