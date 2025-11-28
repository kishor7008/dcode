"use client"

import { X, Clock, Globe } from "lucide-react"
import type { TimeslotDetailsModalProps, TimeDisplayProps } from "@/types"

function TimeDisplay({ label, time, timezone, offset, icon }: TimeDisplayProps) {
  const isUTC = icon === "utc"
  const bgColor = isUTC
    ? "bg-gradient-to-br from-blue-900 to-blue-800"
    : "bg-gradient-to-br from-emerald-900 to-emerald-800"
  const borderColor = isUTC ? "border-blue-600" : "border-emerald-600"
  const dotColor = isUTC ? "bg-blue-400" : "bg-emerald-400"
  const accentColor = isUTC ? "text-blue-400" : "text-emerald-400"

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className={`w-3 h-3 rounded-full ${dotColor} shadow-lg`} />
        <label className="text-xs font-semibold text-slate-300 uppercase tracking-widest">{label}</label>
      </div>
      <div className={`${bgColor} border ${borderColor} rounded-lg p-5 space-y-2 shadow-xl`}>
        <p className="text-white font-mono text-base md:text-lg break-words leading-relaxed">{time}</p>
        {timezone && (
          <div className="pt-3 border-t border-slate-700 flex items-center justify-between">
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Globe className="w-3 h-3" />
              Timezone
            </span>
            <span className={`text-sm font-semibold ${accentColor}`}>
              {timezone} (UTC{offset! > 0 ? "+" : ""}
              {offset})
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * TimeslotDetailsModal Component
 */
export default function TimeslotDetailsModal({ details, isOpen, onClose }: TimeslotDetailsModalProps) {
  if (!isOpen || !details) return null

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-all duration-300"
        onClick={onClose}
        role="presentation"
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 border border-slate-700 rounded-2xl shadow-2xl max-w-md w-full pointer-events-auto transform transition-all duration-300 scale-100 animate-in fade-in zoom-in-95"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="flex items-center justify-between p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/50 to-slate-900/50">
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-blue-400" />
              <h2 id="modal-title" className="text-2xl font-bold text-white">
                Timeslot Details
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors duration-200 group"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
            </button>
          </div>

          <div className="p-6 space-y-5">
            {/* Original UTC Timeslot */}
            <TimeDisplay label="Original UTC Timeslot" time={details.utcTimeslot} icon="utc" />

            <div className="flex items-center gap-3 my-2">
              <div className="flex-1 h-px bg-gradient-to-r from-slate-700 to-transparent" />
              <div className="text-slate-500 text-xl">↓</div>
              <div className="flex-1 h-px bg-gradient-to-l from-slate-700 to-transparent" />
            </div>

            {/* Converted Timeslot */}
            <TimeDisplay
              label={`Converted to ${details.timezone.name}`}
              time={details.convertedTimeslot}
              timezone={details.timezone.id}
              offset={details.timezone.offset}
              icon="converted"
            />

            <div className="flex gap-3 pt-4">
              <button
                onClick={onClose}
                className="flex-1 bg-slate-700/50 hover:bg-slate-600/50 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 border border-slate-600/50 hover:border-slate-500"
              >
                Close
              </button>
              
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
