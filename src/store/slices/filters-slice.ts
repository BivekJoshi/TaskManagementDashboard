import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import { DEFAULT_FILTERS } from '@/constants'
import type { TaskPriority, TaskStatus } from '@/types'

const filtersSlice = createSlice({
  name: 'filters',
  initialState: DEFAULT_FILTERS,
  reducers: {
    searchChanged(state, action: PayloadAction<string>) {
      state.search = action.payload
    },
    statusFilterChanged(state, action: PayloadAction<TaskStatus | 'all'>) {
      state.status = action.payload
    },
    priorityFilterChanged(state, action: PayloadAction<TaskPriority | 'all'>) {
      state.priority = action.payload
    },
    sortOrderToggled(state) {
      state.sortOrder = state.sortOrder === 'asc' ? 'desc' : 'asc'
    },
    filtersReset() {
      return DEFAULT_FILTERS
    },
  },
})

export const {
  searchChanged,
  statusFilterChanged,
  priorityFilterChanged,
  sortOrderToggled,
  filtersReset,
} = filtersSlice.actions

export const filtersReducer = filtersSlice.reducer
