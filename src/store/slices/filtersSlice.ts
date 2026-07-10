import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import { DEFAULT_FILTERS } from '@/constants'
import type { SortOrder, TaskFilters, TaskPriority, TaskStatus } from '@/types'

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
    sortOrderChanged(state, action: PayloadAction<SortOrder>) {
      state.sortOrder = action.payload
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
  sortOrderChanged,
  sortOrderToggled,
  filtersReset,
} = filtersSlice.actions
export const filtersReducer = filtersSlice.reducer

/** True when any filter deviates from the default — drives the "Clear" button. */
export function hasActiveFilters(filters: TaskFilters): boolean {
  return (
    filters.search !== DEFAULT_FILTERS.search ||
    filters.status !== DEFAULT_FILTERS.status ||
    filters.priority !== DEFAULT_FILTERS.priority
  )
}
