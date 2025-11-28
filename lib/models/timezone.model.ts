/**
 * Timezone MongoDB Schema and Model
 */

import type { Timezone } from "@/types"


export interface TimezoneDocument extends Timezone {
  _id: string 
  createdAt: Date 
  updatedAt: Date 
}

/**
 * Timezone Collection Schema Definition
 */
export const timezoneSchema = {
  name: "timezones",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["_id", "id", "name", "offset", "createdAt"],
      properties: {
        _id: {
          bsonType: "string",
          description: "Unique timezone identifier (e.g., 'PT', 'IST')",
          minLength: 2,
          maxLength: 10,
        },
        id: {
          bsonType: "string",
          description: "Timezone ID matching _id",
          minLength: 2,
          maxLength: 10,
        },
        name: {
          bsonType: "string",
          description: "Human-readable timezone name",
          minLength: 1,
          maxLength: 100,
        },
        offset: {
          bsonType: "double",
          description: "UTC offset in hours (can be decimal for half-hour zones)",
          minimum: -12,
          maximum: 14,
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
  indexes: [{ key: { id: 1 }, unique: true }, { key: { createdAt: -1 } }],
}

/**
 * Converts a timezone document to a Timezone object
 */
export function toTimezoneDTO(doc: TimezoneDocument): Timezone {
  return {
    id: doc.id,
    name: doc.name,
    offset: doc.offset,
  }
}
