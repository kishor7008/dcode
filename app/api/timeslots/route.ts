/**
 * GET /api/timeslots
 * Fetches all available timeslots from MongoDB in UTC format
 */

import { initializeDatabase } from "@/lib/database"
import { getTimeslotsHandler } from "@/lib/controllers/timeslot.controller"

export async function GET() {
  try {
    await initializeDatabase()
    const result = await getTimeslotsHandler()

    if (!result.success) {
      return Response.json({ error: result.error }, { status: 400 })
    }

    return Response.json(result.data, { status: 200 })
  } catch (error) {
    console.error("[Timeslot API] Error fetching timeslots:", error)
    return Response.json({ error: "Failed to fetch timeslots" }, { status: 500 })
  }
}

