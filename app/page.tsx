"use client"

import { useState, useEffect } from "react"
import { Plus } from "lucide-react"
import TimezoneSelector from "@/components/timezone-selector"
import TimeslotList from "@/components/timeslot-list"
import TimeslotDetailsModal from "@/components/timeslot-details-modal"
import LoadingState from "@/components/loading-state"
import ErrorState from "@/components/error-state"
import type { Timezone, SelectedTimeslotData } from "@/types"
import { convertTimeslotToTimezone } from "@/utils/timezone-converter"

/**
 * Home Component - Main Application Page
 * Manages state for timezone, timeslots, and UI modals
 */
export default function Home() {
  const [timezones, setTimezones] = useState<Timezone[]>([])
  const [utcTimeslots, setUtcTimeslots] = useState<string[]>([])
  const [selectedTimezone, setSelectedTimezone] = useState<Timezone | null>(null)
  const [selectedTimeslot, setSelectedTimeslot] = useState<string | null>(null)
  const [timeslotDetails, setTimeslotDetails] = useState<SelectedTimeslotData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [addTimezoneModalOpen, setAddTimezoneModalOpen] = useState(false)
  const [addTimeslotModalOpen, setAddTimeslotModalOpen] = useState(false)
  const [detailsModalOpen, setDetailsModalOpen] = useState(false)

  // Fetch timezones and timeslots on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const tzResponse = await fetch("/api/timezones")
        if (!tzResponse.ok) throw new Error("Failed to fetch timezones")
        const tzData = await tzResponse.json()
        setTimezones(tzData)

        const tsResponse = await fetch("/api/timeslots")
        if (!tsResponse.ok) throw new Error("Failed to fetch timeslots")
        const tsData = await tsResponse.json()
        setUtcTimeslots(tsData)

        // Set default timezone to UTC
        const utcTimezone: Timezone = {
          id: "UTC",
          name: "Coordinated Universal Time",
          offset: 0,
        }
        setSelectedTimezone(utcTimezone)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Handle timezone change
  const handleTimezoneChange = (timezone: Timezone) => {
    setSelectedTimezone(timezone)
    setSelectedTimeslot(null)
    setTimeslotDetails(null)
    setDetailsModalOpen(false)
  }

  // Handle timeslot selection
  const handleTimeslotSelect = (timeslot: string) => {
    setSelectedTimeslot(timeslot)
    setDetailsModalOpen(false)
  }

  const handleShowDetails = () => {
    if (selectedTimeslot && selectedTimezone) {
      const utcTime = utcTimeslots.find(
        (slot) => convertTimeslotToTimezone(slot, selectedTimezone.offset) === selectedTimeslot,
      )

      const details: SelectedTimeslotData = {
        utcTimeslot: utcTime || selectedTimeslot,
        convertedTimeslot: selectedTimeslot,
        timezone: selectedTimezone,
      }
      setTimeslotDetails(details)
      setDetailsModalOpen(true)
    }
  }

  // Handle successful data addition
  const handleDataAdded = async () => {
    try {
      const tzResponse = await fetch("/api/timezones")
      if (tzResponse.ok) {
        const tzData = await tzResponse.json()
        setTimezones(tzData)
      }

      const tsResponse = await fetch("/api/timeslots")
      if (tsResponse.ok) {
        const tsData = await tsResponse.json()
        setUtcTimeslots(tsData)
      }
    } catch (err) {
      console.error("Error refreshing data:", err)
    }
  }

  if (loading) return <LoadingState />
  if (error) return <ErrorState error={error} />

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Timezone & Timeslot Manager</h1>
          <p className="text-slate-400">Select a timezone and manage timeslots across different regions</p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {/* Left Panel - Timezone Selector */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Select Timezone</h2>
              </div>
              <TimezoneSelector
                timezones={timezones}
                selectedTimezone={selectedTimezone}
                onTimezoneChange={handleTimezoneChange}
              />
            </div>
          </div>

          {/* Middle & Right Panel - Timeslot List */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {/* Timeslot List */}
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-white">Available Timeslots</h2>
                </div>
                <TimeslotList
                  utcTimeslots={utcTimeslots}
                  selectedTimezone={selectedTimezone}
                  selectedTimeslot={selectedTimeslot}
                  onTimeslotSelect={handleTimeslotSelect}
                  onShowDetails={handleShowDetails}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <TimeslotDetailsModal
        details={timeslotDetails}
        isOpen={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
      />

   

    </main>
  )
}
