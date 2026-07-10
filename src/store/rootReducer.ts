import { combineReducers } from '@reduxjs/toolkit'

import { api } from '@/services/api'

import { authReducer } from './slices/authSlice'
import { filtersReducer } from './slices/filtersSlice'
import { preferencesReducer } from './slices/preferencesSlice'
import { uiReducer } from './slices/uiSlice'

export const rootReducer = combineReducers({
  [api.reducerPath]: api.reducer,
  auth: authReducer,
  filters: filtersReducer,
  preferences: preferencesReducer,
  ui: uiReducer,
})

export type RootState = ReturnType<typeof rootReducer>
