import { useEffect, useState } from "react";

export const NEXT_INTAKE_AT = null; // Set an ISO 8601 date with timezone when announced.

function getCountdown(target) {
  if (!target) return null;

  const targetTime = Date.parse(target);
  if (Number.isNaN(targetTime)) {
    throw new Error("NEXT_INTAKE_AT must be a valid ISO 8601 date and time.");
  }

  const remaining = Math.max(0, targetTime - Date.now());
  return {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining / 3600000) % 24),
    minutes: Math.floor((remaining / 60000) % 60),
    seconds: Math.floor((remaining / 1000) % 60),
    isComplete: remaining === 0,
  };
}

export function useCountdown(target) {
  const [countdown, setCountdown] = useState(() => getCountdown(target));

  useEffect(() => {
    if (!target) {
      setCountdown(null);
      return undefined;
    }

    const updateCountdown = () => {
      const nextCountdown = getCountdown(target);
      setCountdown(nextCountdown);
      return nextCountdown;
    };

    if (updateCountdown().isComplete) return undefined;

    const timerId = window.setInterval(() => {
      if (updateCountdown().isComplete) window.clearInterval(timerId);
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [target]);

  return countdown;
}
