/**
 * Timezone Controller
 * Handles HTTP requests for timezone operations
 */

import { fetchAllTimezones } from "../services/timezone.service"
import type {  ApiResponse, Timezone } from "@/types"

/**
 * GET handler for fetching all timezones
 */
export async function getTimezonesHandler(): Promise<ApiResponse<Timezone[]>> {
  try {
    const timezones = await fetchAllTimezones()
    return {
      success: true,
      data: timezones,
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error occurred"
    return {
      success: false,
      error: message,
    }
  }
}

