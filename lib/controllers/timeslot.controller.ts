/**
 * Timeslot Controller
 * Routes requests to appropriate service methods
 */

import { fetchAllTimeslots } from "../services/timeslot.service"
import type {  ApiResponse } from "@/types"

/**
 * GET handler for fetching all timeslots
 */
export async function getTimeslotsHandler(): Promise<ApiResponse<string[]>> {
  try {
    const timeslots = await fetchAllTimeslots()
    return {
      success: true,
      data: timeslots,
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error occurred"
    return {
      success: false,
      error: message,
    }
  }
}
