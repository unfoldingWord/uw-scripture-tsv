import { describe, expect, it } from 'vitest'
import { addTsvRow, deleteTsvRow } from './tsvDataActions'
import { getChapterVerse } from './tsvRowUtils'
import {
  doesItemIndexExistInTsvs,
  isValidTSVRow,
} from './scriptureTsvValidation'
import { ScriptureTSV, TSVRow } from '../types/TsvTypes'

const first = { Reference: '1:1', ID: 'a123' }
const second = { Reference: '1:1', ID: 'b234' }
const original: ScriptureTSV = { 1: { 1: [first, second] } }

function expectFailure(action: () => unknown, message: RegExp) {
  expect(action).toThrow(
    expect.objectContaining({
      name: 'TsvRowError',
      userMessage: expect.stringMatching(message),
    })
  )
  expect(original[1][1]).toEqual([first, second])
}

describe('row errors for applications', () => {
  it.each([
    [{ ...first, ID: '12' }, /ID.*letter/i],
    [{ ...first, Reference: '' }, /chapter:verse/i],
    [{ ...first, Reference: '9:9' }, /book/i],
    [{ ...first, Note: 4 }, /text/i],
  ] as [TSVRow, RegExp][])('explains invalid input %o', (row, message) => {
    expect(isValidTSVRow(row, 'tit')).toBe(false)
    expectFailure(() => addTsvRow(original, row, 1, 1, 0, 'tit'), message)
  })

  it('handles an empty reference before the sandbox looks up its verse', () => {
    expectFailure(() => getChapterVerse(''), /chapter:verse/i)
  })

  it('distinguishes an unavailable chapter from a new verse', () => {
    const row = { ID: 'c345', Reference: '2:1' }
    expectFailure(() => addTsvRow(original, row, 2, 1, 0, 'tit'), /chapter/i)
    const corrected = { ...row, Reference: '1:2' }
    const updated = addTsvRow(original, corrected, 1, 2, 0, 'tit')
    expect(updated[1][2]).toEqual([corrected])
    expect(original[1][2]).toBeUndefined()
  })

  it('reports malformed files for both operations', () => {
    const invalid = { 1: { 1: null } } as unknown as ScriptureTSV
    expectFailure(() => addTsvRow(invalid, first, 1, 1, 0, 'tit'), /file/i)
    expectFailure(() => deleteTsvRow(invalid, 1, 1, 0), /file/i)
  })

  it.each([-1, 0.5, 2, NaN])('rejects invalid delete index %s', index => {
    expect(doesItemIndexExistInTsvs(original, 1, 1, index)).toBe(false)
    expectFailure(() => deleteTsvRow(original, 1, 1, index), /select/i)
    expect(deleteTsvRow(original, 1, 1, 0)[1][1]).toEqual([second])
  })
})
