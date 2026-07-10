import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

/**
 * Single API slice. Feature endpoints are attached with `injectEndpoints` so
 * each feature owns its own queries without this module importing them.
 *
 * This reducer is deliberately left out of the persist whitelist — a rehydrated
 * cache would serve stale tasks before any refetch resolves.
 */
export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Task'],
  endpoints: () => ({}),
})
