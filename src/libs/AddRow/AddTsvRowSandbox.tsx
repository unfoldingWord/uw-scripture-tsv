import React, { useState } from 'react'

import useTsvData from '../../core/hooks/useTsvData'
import useAddTsv from './hooks/useAddTsv'
import AddRowButton from './components/AddRowButton'
import AddRowDialogModeless from './components/AddRowDialogModeless'
import AddRowForm from './components/AddRowForm'
import { titusTsvs } from '../../assets/titusTsvs'
import { getChapterVerse } from '../../core/tsvRowUtils'
import { TsvRowError } from '../../core/tsvRowError'
import { TSVRow, ChapterNum, VerseNum, ItemIndex } from '../../types/TsvTypes'

/**
 * @description This file is meant to act as a sandbox to display the content
 * of the uw-scripture-tsv library. Currently this sandbox creates an add TSV
 * button that utilizes the custom hooks and utility functions contained in
 * the application.
 *
 * Users of this library should be able to look at this sandbox and have an idea
 * of how to use each part of this library.
 *
 * This is the same as the code that will go in the MD file, but this is a
 * workaround so that Styleguide will display this example.
 */
const chapter: ChapterNum = 1
const verse: VerseNum = 2
const itemIndex: ItemIndex = 1
const columnsFilter: string[] = [
  'Reference',
  'Chapter',
  'Verse',
  'SupportReference',
]

const AddTsvRowSandbox: React.FC = () => {
  const [errorMessage, setErrorMessage] = useState('')
  const { onTsvAdd } = useTsvData({
    tsvs: titusTsvs,
    chapter,
    verse,
    itemIndex,
  })

  const addRowToTsv = (row: TSVRow | {}) => {
    if (!('Reference' in row)) {
      throw new TsvRowError('Missing Reference', 'Enter a reference.')
    }
    const target = getChapterVerse(row.Reference)
    const index =
      target.chapter === chapter && target.verse === verse ? itemIndex : 0
    if (!onTsvAdd(row, target.chapter, target.verse, 'tit', index)) {
      throw new TsvRowError(
        'TSV not loaded',
        'Wait for the file to load and try again.'
      )
    }
  }

  const {
    isAddRowDialogOpen,
    openAddRowDialog,
    closeAddRowDialog,
    submitRowEdits,
    newRow,
    changeRowValue,
    columnsFilterOptions,
  } = useAddTsv({
    tsvs: titusTsvs,
    chapter,
    verse,
    columnsFilter,
    addRowToTsv,
  })

  const submit = () => {
    try {
      submitRowEdits()
      setErrorMessage('')
    } catch (error) {
      setErrorMessage(
        error instanceof TsvRowError
          ? error.userMessage
          : 'Could not add the row. Please try again.'
      )
    }
  }

  const tsvForm =
    newRow &&
    Object.keys(newRow).length !== 0 &&
    newRow.constructor === Object ? (
      <AddRowForm
        newRow={newRow as TSVRow}
        changeRowValue={(column, value) => {
          setErrorMessage('')
          changeRowValue(column, value)
        }}
        columnsFilterOptions={columnsFilterOptions}
      />
    ) : (
      <>
        <p>New Row has not been initialized!</p>
      </>
    )

  return (
    <div>
      <AddRowButton
        onClick={() => {
          setErrorMessage('')
          openAddRowDialog()
        }}
      />
      <AddRowDialogModeless
        open={isAddRowDialogOpen}
        onClose={closeAddRowDialog}
        onSubmit={submit}
        errorMessage={errorMessage}
        tsvForm={tsvForm}
      />
    </div>
  )
}

export default AddTsvRowSandbox
