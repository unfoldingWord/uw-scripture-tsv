import React, { useState } from 'react'

import useTsvData from '../../core/hooks/useTsvData'
import { TsvRowError } from '../../core/tsvRowError'
import DeleteRowButton from './components/DeleteRowButton'
import DeleteRowDialog from './components/DeleteRowDialog'
import { titusTsvs } from '../../assets/titusTsvs'
import { ChapterNum, VerseNum, ItemIndex } from '../../types/TsvTypes'

/**
 * @description This file is meant to act as a sandbox to display the content
 * of the uw-scripture-tsv library. Currently this sandbox creates a delete TSV
 * button that utilizes the custom hooks and utility functions contained in
 * the application.
 *
 * Users of this library should be able to look at this sandbox and have an idea
 * of how to use each part of this library.
 */

const chapter: ChapterNum = 1
const verse: VerseNum = 1
const itemIndex: ItemIndex = 0

const DeleteTsvRowSandbox: React.FC = () => {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const { getTsvRow, onTsvDelete } = useTsvData({
    tsvs: titusTsvs,
    chapter,
    verse,
    itemIndex,
  })

  const onDeleteButtonClick = () => {
    setErrorMessage('')
    setIsDeleteDialogOpen(true)
  }

  const closeDeleteDialog = () => setIsDeleteDialogOpen(false)

  const confirmDelete = () => {
    try {
      if (!onTsvDelete(itemIndex)) {
        setErrorMessage('Wait for the file to load and try again.')
        return
      }
      closeDeleteDialog()
    } catch (error) {
      setErrorMessage(
        error instanceof TsvRowError
          ? error.userMessage
          : 'Could not delete the row. Please try again.'
      )
    }
  }

  return (
    <div>
      <DeleteRowButton onClick={onDeleteButtonClick} />
      <DeleteRowDialog
        open={isDeleteDialogOpen}
        onClose={closeDeleteDialog}
        onSubmit={confirmDelete}
        errorMessage={errorMessage}
        currentRow={getTsvRow(itemIndex)}
      />
    </div>
  )
}

export default DeleteTsvRowSandbox
