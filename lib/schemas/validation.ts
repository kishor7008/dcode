


export const TimezoneValidationSchema = {
  // Field validation rules
  fields: {
    id: {
      type: "string",
      required: true,
      minLength: 2,
      maxLength: 10,
      pattern: /^[A-Z]+$/,
    },
    name: {
      type: "string",
      required: true,
      minLength: 1,
      maxLength: 100,
      
    },
    offset: {
      type: "number",
      required: true,
      minimum: -12,
      maximum: 14,
      step: 0.5,
    },
  },

}

/**
 * Timeslot Validation Schema
 */
export const TimeslotValidationSchema = {
  // Field validation rules
  fields: {
    utc: {
      type: "string",
      required: true,
      pattern: /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/,
    },
  },


 
}


export const ResponseSchema = {
  timezone: {
    success: "{ success: true, data: { id: string, name: string, offset: number } }",
    error: "{ success: false, error: string }",
  },
  timeslot: {
    success: "{ success: true, data: string }",
    error: "{ success: false, error: string }",
  },
}
