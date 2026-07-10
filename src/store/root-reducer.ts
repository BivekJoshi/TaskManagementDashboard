import { combineReducers } from '@reduxjs/toolkit'

import { api } from '@/services/api'

import { authReducer } from './slices/auth-slice'
import { filtersReducer } from './slices/filters-slice'
import { preferencesReducer } from './slices/preferences-slice'
import { uiReducer } from './slices/ui-slice'

export const rootReducer = combineReducers({
  [api.reducerPath]: api.reducer,
  auth: authReducer,
  filters: filtersReducer,
  preferences: preferencesReducer,
  ui: uiReducer,
})

export type RootState = ReturnType<typeof rootReducer>
