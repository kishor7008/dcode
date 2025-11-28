
import { getTimezones as dbGetTimezones, addTimezone } from "../database"
import type { Timezone } from "@/types"

/**
 * Fetches all timezones
 */
export async function fetchAllTimezones(): Promise<Timezone[]> {
  try {
    return await dbGetTimezones()
  } catch (error) {
    console.error("[TimezoneService] Error fetching timezones:", error)
    throw new Error("Failed to fetch timezones")
  }
}




