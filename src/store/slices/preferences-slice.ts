import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import type { TaskView } from '@/types'

interface PreferencesState {
  taskView: TaskView
}

/**
 * Theme is absent on purpose. `next-themes` owns it, writing to its own
 * `localStorage` key and applying the class before first paint. Mirroring it
 * here would give two sources of truth that disagree on reload.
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
