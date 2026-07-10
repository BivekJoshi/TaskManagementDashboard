import { configureStore } from '@reduxjs/toolkit'
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from 'redux-persist'

import { PERSIST_KEY, PERSIST_VERSION } from '@/constants'
import { api } from '@/services/api'

import { storage } from './persist'
import { rootReducer } from './rootReducer'
import type { RootState } from './rootReducer'

const persistedReducer = persistReducer<RootState>(
  {
    key: PERSIST_KEY,
    version: PERSIST_VERSION,
    storage,
    // Only these three survive a reload. `api` is excluded so the RTK Query
    // cache is never rehydrated, and `ui` is excluded because dialog state
    // should not outlive the session.
    whitelist: ['auth', 'preferences', 'filters'],
  },
  rootReducer,
)

export function makeStore() {
  return configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          // redux-persist dispatches these with non-serializable payloads.
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }).concat(api.middleware),
  })
}

export const store = makeStore()
export const persistor = persistStore(store)

export type AppStore = ReturnType<typeof makeStore>
export type AppDispatch = AppStore['dispatch']
export type { RootState }
