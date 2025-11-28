"use client"

import type { TimeslotDetailsType } from "@/types"

interface TimeslotDetailsProps {
  details: TimeslotDetailsType | null
}

/**
 * TimeslotDetails Component
 * Displays the original UTC timeslot and the converted timeslot in the selected timezone
 */
export default function TimeslotDetails({ details }: TimeslotDetailsProps) {
  if (!details) {
    return (
      <div className="text-center py-8">
        <p className="text-slate-400">No details to display</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white">Timeslot Details</h3>

      {/* Original UTC Timeslot */}
      <div className="bg-slate-700 p-4 rounded-lg">
        <p className="text-xs text-slate-400 mb-1">Original Timeslot (UTC)</p>
        <p className="text-white font-mono text-sm break-words">{details.utcTimeslot}</p>
      </div>

      {/* Converted Timeslot */}
      <div className="bg-slate-700 p-4 rounded-lg">
        <p className="text-xs text-slate-400 mb-1">Converted to {details.timezone.name}</p>
        <p className="text-white font-mono text-sm break-words">{details.convertedTimeslot}</p>
        <p className="text-xs text-slate-500 mt-2">
          Offset: UTC{details.timezone.offset > 0 ? "+" : ""}
          {details.timezone.offset}
        </p>
      </div>
    </div>
  )
}
