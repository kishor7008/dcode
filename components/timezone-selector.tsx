"use client"

import type { Timezone } from "@/types"

interface TimezoneSelectorProps {
  timezones: Timezone[]
  selectedTimezone: Timezone | null
  onTimezoneChange: (timezone: Timezone) => void
}

/**
 * TimezoneSelectorComponent
 */
export default function TimezoneSelector({ timezones, selectedTimezone, onTimezoneChange }: TimezoneSelectorProps) {
  return (
    <div className="w-full">
      <select
        value={selectedTimezone?.id || ""}
        onChange={(e) => {
          const timezone = timezones.find((tz) => tz.id === e.target.value)
          if (timezone) onTimezoneChange(timezone)
        }}
        className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-lg focus:outline-none focus:border-blue-500 cursor-pointer"
      >
        <option value="" disabled>
          Choose a timezone...
        </option>
        {timezones.map((timezone) => (
          <option key={timezone.id} value={timezone.id}>
            {timezone.name} (UTC{timezone.offset > 0 ? "+" : ""}
            {timezone.offset})
          </option>
        ))}
      </select>
      {selectedTimezone && (
        <div className="mt-4 p-3 bg-slate-700 rounded-lg">
          <p className="text-sm text-slate-300">Selected:</p>
          <p className="text-white font-semibold">{selectedTimezone.name}</p>
          <p className="text-xs text-slate-400">
            UTC{selectedTimezone.offset > 0 ? "+" : ""}
            {selectedTimezone.offset}
          </p>
        </div>
      )}
    </div>
  )
}
