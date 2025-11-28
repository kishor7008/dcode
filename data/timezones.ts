
import type { Timezone } from "@/types"

export const timezones: Timezone[] = [
  { id: "PT", name: "Pacific Time", offset: -8 },
  { id: "MT", name: "Mountain Time", offset: -7 },
  { id: "CT", name: "Central Time", offset: -6 },
  { id: "ET", name: "Eastern Time", offset: -5 },
  { id: "AKT", name: "Alaska Time", offset: -9 },
  { id: "HAT", name: "Hawaii-Aleutian Time", offset: -10 },
  { id: "IST", name: "India Standard Time", offset: 5.5 },
  { id: "CST", name: "China Standard Time", offset: 8 },
]
