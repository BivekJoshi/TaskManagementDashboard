import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import type { AuthState, User } from '@/types'

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    credentialsReceived(
      state,
      action: PayloadAction<{ user: User; token: string }>,
    ) {
      state.user = action.payload.user
      state.token = action.payload.token
      state.isAuthenticated = true
    },
    loggedOut() {
      return initialState
    },
  },
})

export const { credentialsReceived, loggedOut } = authSlice.actions
export const authReducer = authSlice.reducer
