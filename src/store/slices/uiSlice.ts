import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

/**
 * Transient interface state. Deliberately excluded from persistence — a
 * rehydrated open dialog referencing a since-deleted task is a bug, not a
 * feature.
 */
interface UiState {
  /** The task a dialog is currently acting on. */
  selectedTaskId: string | null
  taskFormOpen: boolean
  deleteDialogOpen: boolean
  mobileNavOpen: boolean
}

const initialState: UiState = {
  selectedTaskId: null,
  taskFormOpen: false,
  deleteDialogOpen: false,
  mobileNavOpen: false,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    taskCreateRequested(state) {
      state.selectedTaskId = null
      state.taskFormOpen = true
    },
    taskEditRequested(state, action: PayloadAction<string>) {
      state.selectedTaskId = action.payload
      state.taskFormOpen = true
    },
    // `selectedTaskId` survives both close actions on purpose: clearing it here
    // would blank the dialog's contents mid exit-animation.
    taskFormClosed(state) {
      state.taskFormOpen = false
    },
    taskDeleteRequested(state, action: PayloadAction<string>) {
      state.selectedTaskId = action.payload
      state.deleteDialogOpen = true
    },
    taskDeleteDialogClosed(state) {
      state.deleteDialogOpen = false
    },
    mobileNavToggled(state) {
      state.mobileNavOpen = !state.mobileNavOpen
    },
    mobileNavSet(state, action: PayloadAction<boolean>) {
      state.mobileNavOpen = action.payload
    },
  },
})

export const {
  taskCreateRequested,
  taskEditRequested,
  taskFormClosed,
  taskDeleteRequested,
  taskDeleteDialogClosed,
  mobileNavToggled,
  mobileNavSet,
} = uiSlice.actions
export const uiReducer = uiSlice.reducer
