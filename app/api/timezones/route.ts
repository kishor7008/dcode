/**
 * GET /api/timezones
 * Fetches all available timezones from MongoDB
 */

import { initializeDatabase } from "@/lib/database"
import { getTimezonesHandler } from "@/lib/controllers/timezone.controller"

export async function GET() {
  try {
    await initializeDatabase()
    const result = await getTimezonesHandler()

    if (!result.success) {
      return Response.json({ error: result.error }, { status: 400 })
    }

    return Response.json(result.data, { status: 200 })
  } catch (error) {
    console.error("[Timezone API] Error fetching timezones:", error)
    return Response.json({ error: "Failed to fetch timezones" }, { status: 500 })
  }
}
