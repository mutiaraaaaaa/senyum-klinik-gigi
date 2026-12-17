import { describe, expect, it } from "vitest";
import { DOCTORS, getClinicNow, isClinicOpen, isDoctorAvailable } from "@/lib/clinic-data";

describe("clinic opening hours", () => {
  it("is closed on Sunday", () => {
    expect(isClinicOpen({ day: 0, minutes: 12 * 60 })).toBe(false);
  });

  it("opens at 09.00 and closes at 20.00 on weekdays", () => {
    expect(isClinicOpen({ day: 1, minutes: 8 * 60 + 59 })).toBe(false);
    expect(isClinicOpen({ day: 1, minutes: 9 * 60 })).toBe(true);
    expect(isClinicOpen({ day: 1, minutes: 19 * 60 + 59 })).toBe(true);
    expect(isClinicOpen({ day: 1, minutes: 20 * 60 })).toBe(false);
  });

  it("closes at 16.00 on Saturday", () => {
    expect(isClinicOpen({ day: 6, minutes: 15 * 60 + 59 })).toBe(true);
    expect(isClinicOpen({ day: 6, minutes: 16 * 60 })).toBe(false);
  });

  it("reads the time in the clinic's time zone", () => {
    // Thursday 05:07 UTC is Thursday 13:07 at the clinic (UTC+8).
    expect(getClinicNow(new Date("2026-12-17T05:07:00Z"))).toEqual({ day: 4, minutes: 13 * 60 + 7 });
  });
});

describe("doctor availability", () => {
  it("marks a doctor available only during their practice hours", () => {
    const doctor = DOCTORS.find((d) => d.id === "anindya");
    expect(doctor).toBeDefined();
    if (!doctor) return;
    expect(isDoctorAvailable(doctor, { day: 1, minutes: 10 * 60 })).toBe(true);
    expect(isDoctorAvailable(doctor, { day: 1, minutes: 16 * 60 })).toBe(false);
    expect(isDoctorAvailable(doctor, { day: 2, minutes: 10 * 60 })).toBe(false);
  });
});
