/**
 * Timeslot MongoDB Schema and Model
 * Defines the database structure for timeslot documents
 */


export interface TimeslotDocument {
  _id: string
  utc: string 
  createdAt: Date 
  updatedAt?: Date 
}

/**
 * Timeslot Collection Schema Definition
 */
export const timeslotSchema = {
  name: "timeslots",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["_id", "utc", "createdAt"],
      properties: {
        _id: {
          bsonType: "string",
          description: "Unique timeslot identifier",
        },
        utc: {
          bsonType: "string",
          description: "ISO 8601 formatted UTC timeslot (e.g., '2025-01-23T10:00:00Z')",
          pattern: "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}Z$",
        },
        createdAt: {
          bsonType: "date",
          description: "Document creation timestamp",
        },
        updatedAt: {
          bsonType: "date",
          description: "Document last update timestamp",
        },
      },
    },
  },
  indexes: [{ key: { utc: 1 }, unique: true }, { key: { createdAt: -1 } }],
}

/**
 * Validates if a string is a valid
 */
export function isValidUTCFormat(utc: string): boolean {
  const isoRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/
  if (!isoRegex.test(utc)) return false

  try {
    const date = new Date(utc)
    return date instanceof Date && !isNaN(date.getTime())
  } catch {
    return false
  }
}


export function toTimeslotDTO(doc: TimeslotDocument): string {
  return doc.utc
}
