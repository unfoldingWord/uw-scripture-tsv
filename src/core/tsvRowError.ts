/**
 * An expected row operation failure. Keep the diagnostic message for callers
 * that already log it and provide a separate message suitable for the UI.
 */
export class TsvRowError extends Error {
  constructor(
    message: string,
    readonly userMessage: string
  ) {
    super(message)
    this.name = 'TsvRowError'
  }
}

export const invalidReferenceMessage =
  'Enter a reference in chapter:verse format, for example 1:2.'

export const invalidFileMessage =
  'The TSV file has an invalid structure. Check the file and reload it.'
