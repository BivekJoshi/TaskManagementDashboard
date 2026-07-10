import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export const TASK_VIEWS = ['grid', 'table'] as const
export type TaskView = (typeof TASK_VIEWS)[number]

interface PreferencesState {
  taskView: TaskView
}

/**
 * Theme is intentionally absent. `next-themes` already owns it, writing to its
 * own `localStorage` key and applying the class before first paint. Mirroring
 * it here would give two sources of truth that disagree on reload.
 */
const initialState: PreferencesState = {
  taskView: 'grid',
}

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState,
  reducers: {
    taskViewChanged(state, action: PayloadAction<TaskView>) {
      state.taskView = action.payload
    },
  },
})

export const { taskViewChanged } = preferencesSlice.actions
export const preferencesReducer = preferencesSlice.reducer
