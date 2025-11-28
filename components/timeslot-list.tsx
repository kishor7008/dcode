"use client"

import { convertTimeslotToTimezone } from "@/utils/timezone-converter"
import type { Timezone } from "@/types"

interface TimeslotListProps {
  utcTimeslots: string[]
  selectedTimezone: Timezone | null
  selectedTimeslot: string | null
  onTimeslotSelect: (timeslot: string) => void
  onShowDetails: () => void
}

/**
 * TimeslotList Component
 */
export default function TimeslotList({
  utcTimeslots,
  selectedTimezone,
  selectedTimeslot,
  onTimeslotSelect,
  onShowDetails,
}: TimeslotListProps) {
  if (!selectedTimezone) {
    return <div className="text-slate-400 text-center py-4">Loading...</div>
  }

  // Convert UTC timeslots to selected timezone
  const convertedTimeslots = utcTimeslots.map((utcTime) => ({
    utc: utcTime,
    converted: convertTimeslotToTimezone(utcTime, selectedTimezone.offset),
  }))

  return (
    <div className="space-y-2">
      <div className="max-h-96 overflow-y-auto space-y-2">
        {convertedTimeslots.length === 0 ? (
          <div className="text-slate-400 text-center py-4">No timeslots available</div>
        ) : (
          convertedTimeslots.map((slot) => (
            <div key={slot.utc}>
              <button
                onClick={() => onTimeslotSelect(slot.converted)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${
                  selectedTimeslot === slot.converted
                    ? "bg-blue-600 text-white"
                    : "bg-slate-700 text-slate-200 hover:bg-slate-600"
                }`}
              >
                {slot.converted}
              </button>

              {selectedTimeslot === slot.converted && (
                <button
                  onClick={onShowDetails}
                  className="w-full mt-2 mb-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold py-2 px-3 rounded-lg transition-all duration-200 transform hover:scale-105 text-sm shadow-lg"
                >
                  Show Details
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
