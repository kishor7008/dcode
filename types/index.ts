/**
 * Type definitions for the timezone management application
 */

export interface Timezone {
  id: string
  name: string
  offset: number 
}

export interface TimeslotDetailsType {
  utcTimeslot: string
  convertedTimeslot: string
  timezone: Timezone
}

export interface TimeslotDetailsModalProps {
  details: TimeslotDetailsType | null
  isOpen: boolean
  onClose: () => void
}

export interface ModalContentProps {
  details: TimeslotDetailsType
  onClose: () => void
}

export interface TimeDisplayProps {
  label: string
  time: string
  timezone?: string
  offset?: number
  icon: "utc" | "converted"
}



export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

export interface SelectedTimeslotData {
  utcTimeslot: string
  convertedTimeslot: string
  timezone: Timezone
}
