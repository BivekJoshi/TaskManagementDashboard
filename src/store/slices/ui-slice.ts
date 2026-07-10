import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

/**
 * Transient interface state, excluded from persistence: a rehydrated open dialog
 * pointing at a since-deleted task is a bug, not a feature.
 */
interface UiState {
  /** The task the open dialog is acting on. Null means "create". */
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
    taskDeleteRequested(state, action: PayloadAction<string>) {
      state.selectedTaskId = action.payload
      state.deleteDialogOpen = true
    },
    // Both close actions leave `selectedTaskId` set: clearing it here would
    // blank the dialog's contents mid exit-animation.
    taskFormClosed(state) {
      state.taskFormOpen = false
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
  taskDeleteRequested,
  taskFormClosed,
  taskDeleteDialogClosed,
  mobileNavToggled,
  mobileNavSet,
} = uiSlice.actions

export const uiReducer = uiSlice.reducer
