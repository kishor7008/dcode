

import { connectToDatabase } from "./mongodb"
import type { Timezone } from "@/types"
import type { TimezoneDocument } from "./models/timezone.model"
import { toTimezoneDTO } from "./models/timezone.model"
import { TimeslotDocument, toTimeslotDTO } from "./models/timeslot.model"

const SEED_TIMEZONES: Timezone[] = [
  { id: "PT", name: "Pacific Time", offset: -8 },
  { id: "MT", name: "Mountain Time", offset: -7 },
  { id: "CT", name: "Central Time", offset: -6 },
  { id: "ET", name: "Eastern Time", offset: -5 },
  { id: "AKT", name: "Alaska Time", offset: -9 },
  { id: "HAT", name: "Hawaii-Aleutian Time", offset: -10 },
  { id: "IST", name: "India Standard Time", offset: 5.5 },
  { id: "CST", name: "China Standard Time", offset: 8 },
]

const SEED_TIMESLOTS: string[] = [
  "2025-01-23T00:00:00Z",
  "2025-01-23T02:00:00Z",
  "2025-01-23T04:00:00Z",
  "2025-01-23T06:00:00Z",
  "2025-01-23T08:00:00Z",
  "2025-01-23T10:00:00Z",
  "2025-01-23T12:00:00Z",
  "2025-01-23T14:00:00Z",
  "2025-01-23T16:00:00Z",
  "2025-01-23T18:00:00Z",
  "2025-01-23T20:00:00Z",
  "2025-01-23T22:00:00Z",
  "2025-01-24T00:00:00Z",
  "2025-01-24T02:00:00Z",
  "2025-01-24T04:00:00Z",
  "2025-01-24T06:00:00Z",
  "2025-01-24T08:00:00Z",
  "2025-01-24T10:00:00Z",
  "2025-01-24T12:00:00Z",
  "2025-01-24T14:00:00Z",
]

/**
 * Initializes database collections with seed data if empty
 */
export async function initializeDatabase(): Promise<void> {
  const { db } = await connectToDatabase()

  const timezonesCollection = db.collection<TimezoneDocument>("timezones")
  const timeslotsCollection = db.collection<TimeslotDocument>("timeslots")

  // Check if collections have data
  const timezonesCount = await timezonesCollection.countDocuments()
  const timeslotsCount = await timeslotsCollection.countDocuments()

  if (timezonesCount === 0) {
    console.log("[Database] Seeding timezones...")
    await timezonesCollection.insertMany(
      SEED_TIMEZONES.map((tz) => ({
        _id: tz.id,
        id: tz.id,
        name: tz.name,
        offset: tz.offset,
        createdAt: new Date(),
        updatedAt: new Date(),
      })),
    )
  }

  if (timeslotsCount === 0) {
    console.log("[Database] Seeding timeslots...")
    await timeslotsCollection.insertMany(
      SEED_TIMESLOTS.map((slot, index) => ({
        _id: `slot-${index}`,
        utc: slot,
        createdAt: new Date(),
        updatedAt: new Date(),
      })),
    )
  }
}

/**
 * Fetches all timezones from MongoDB
 */
export async function getTimezones(): Promise<Timezone[]> {
  const { db } = await connectToDatabase()
  const timezones = await db.collection<TimezoneDocument>("timezones").find({}).toArray()

  return timezones.map(toTimezoneDTO)
}

/**
 * Fetches all timeslots from MongoDB in UTC format
 */
export async function getTimeslots(): Promise<string[]> {
  const { db } = await connectToDatabase()
  const timeslots = await db.collection<TimeslotDocument>("timeslots").find({}).sort({ _id: 1 }).toArray()

  return timeslots.map(toTimeslotDTO)
}

/**
 * Adds a new timezone to MongoDB
 */
export async function addTimezone(timezone: { id: string; name: string; offset: number }): Promise<Timezone> {
  const { db } = await connectToDatabase()
  const timezonesCollection = db.collection<TimezoneDocument>("timezones")

  const now = new Date()
  await timezonesCollection.insertOne({
    _id: timezone.id,
    id: timezone.id,
    name: timezone.name,
    offset: timezone.offset,
    createdAt: now,
    updatedAt: now,
  })

  return toTimezoneDTO({
    _id: timezone.id,
    id: timezone.id,
    name: timezone.name,
    offset: timezone.offset,
    createdAt: now,
    updatedAt: now,
  })
}

/**
 * Adds a new timeslot to MongoDB
 */
export async function addTimeslot(utc: string): Promise<string> {
  const { db } = await connectToDatabase()
  const timeslotsCollection = db.collection<TimeslotDocument>("timeslots")

  const now = new Date()
  const docId = `slot-${Date.now()}`

  await timeslotsCollection.insertOne({
    _id: docId,
    utc: utc,
    createdAt: now,
    updatedAt: now,
  })

  return toTimeslotDTO({
    _id: docId,
    utc: utc,
    createdAt: now,
    updatedAt: now,
  })
}
