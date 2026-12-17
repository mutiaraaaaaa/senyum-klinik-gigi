import { useEffect, useState } from "react";
import { getClinicNow, type ClinicNow } from "@/lib/clinic-data";

/** Clinic weekday and time, refreshed every 30 seconds. null until the browser has loaded. */
export function useClinicNow(): ClinicNow | null {
  const [now, setNow] = useState<ClinicNow | null>(null);
  useEffect(() => {
    const tick = () => setNow(getClinicNow(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}
