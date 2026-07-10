import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

/**
 * The single API slice. Features attach their own endpoints with
 * `injectEndpoints`, so this module never imports them.
 */
export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Task'],
  endpoints: () => ({}),
})
