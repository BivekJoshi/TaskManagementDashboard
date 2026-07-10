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
import { rootReducer } from './root-reducer'
import type { RootState } from './root-reducer'

const persistedReducer = persistReducer<RootState>(
  {
    key: PERSIST_KEY,
    version: PERSIST_VERSION,
    storage,
    // `api` is excluded so a rehydrated cache never serves stale tasks, and `ui`
    // so dialog state does not outlive the session.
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
