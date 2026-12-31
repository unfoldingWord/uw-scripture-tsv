import React, { ReactNode } from 'react'
import {
  Alert,
  Button,
  Divider,
  Dialog,
  DialogTitle,
  DialogActions,
  DialogContent,
} from '@mui/material'

interface AddRowDialogProps {
  title?: string
  open: boolean
  onClose: () => void
  onSubmit: () => void
  tsvForm: ReactNode
  errorMessage?: string
  style?: React.CSSProperties
}

const AddRowDialog: React.FC<AddRowDialogProps> = ({
  title = 'Add Row',
  open,
  onClose,
  onSubmit,
  tsvForm,
  errorMessage,
  style = {},
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="add-tsv-dialog-title"
      aria-describedby="add-tsv-dialog-description"
      sx={{
        '& .MuiDialog-paper': {
          minWidth: '500px',
          ...style,
        },
      }}
    >
      <DialogTitle id="add-tsv-dialog-title">{title}</DialogTitle>
      <DialogContent>
        <Divider />
        <br />
        {tsvForm}
      </DialogContent>
      <DialogActions>
        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
        <Button onClick={onClose} color="error" autoFocus>
          Cancel
        </Button>
        <Button onClick={onSubmit} color="primary">
          Add
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default AddRowDialog
