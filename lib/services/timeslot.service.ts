

import { getTimeslots as dbGetTimeslots, addTimeslot } from "../database"
import { TimeslotValidationSchema } from "../schemas/validation"

/**
 * Fetches all timeslots
 */
export async function fetchAllTimeslots(): Promise<string[]> {
  try {
    return await dbGetTimeslots()
  } catch (error) {
    console.error("[TimeslotService] Error fetching timeslots:", error)
    throw new Error("Failed to fetch timeslots")
  }
}


