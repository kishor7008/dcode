import { DateTime } from "luxon"

export function convertTimeslotToTimezone(
  utcTimeslot: string,
  offsetHours: number
): string {
  try {
    const dt = DateTime.fromISO(utcTimeslot, { zone: "utc" })

    return dt
      .setZone(`UTC${offsetHours >= 0 ? "+" : ""}${offsetHours}`)
      .toFormat("yyyy-MM-dd'T'HH:mm:ss")
  } catch (err) {
    console.error("Error converting timeslot:", err)
    return utcTimeslot
  }
}

export function isValidTimezoneOffset(offset: number): boolean {
  return offset >= -12 && offset <= 14
}
