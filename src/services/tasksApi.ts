import type { Task, TaskDraft, TaskUpdate } from '@/types'

import { api } from './api'

const LIST_ID = 'LIST' as const

export const tasksApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getTasks: builder.query<Task[], void>({
      query: () => '/tasks',
      providesTags: (tasks) => [
        { type: 'Task' as const, id: LIST_ID },
        ...(tasks ?? []).map((task) => ({
          type: 'Task' as const,
          id: task.id,
        })),
      ],
    }),

    getTask: builder.query<Task, string>({
      query: (id) => `/tasks/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Task', id }],
    }),

    createTask: builder.mutation<Task, TaskDraft>({
      query: (draft) => ({ url: '/tasks', method: 'POST', body: draft }),
      invalidatesTags: [{ type: 'Task', id: LIST_ID }],
    }),

    updateTask: builder.mutation<Task, TaskUpdate>({
      query: ({ id, ...patch }) => ({
        url: `/tasks/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      // Status changes are toggled straight from the list, so the edit needs to
      // land instantly. Both cached shapes are patched, then rolled back
      // together if the request fails.
      async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
        const patchList = dispatch(
          tasksApi.util.updateQueryData('getTasks', undefined, (draft) => {
            const target = draft.find((task) => task.id === id)
            if (target) Object.assign(target, patch)
          }),
        )
        const patchDetail = dispatch(
          tasksApi.util.updateQueryData('getTask', id, (draft) => {
            Object.assign(draft, patch)
          }),
        )

        try {
          await queryFulfilled
        } catch {
          patchList.undo()
          patchDetail.undo()
        }
      },
      // `updatedAt` is server-assigned, so reconcile against the server rather
      // than trusting the optimistic copy. Because `getTasks` also provides a
      // per-id tag, this refetches the list alongside the detail view; the
      // optimistic patch is what covers the gap until they land.
      invalidatesTags: (_result, error, { id }) =>
        error ? [] : [{ type: 'Task', id }],
    }),

    deleteTask: builder.mutation<void, string>({
      query: (id) => ({ url: `/tasks/${id}`, method: 'DELETE' }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const patchList = dispatch(
          tasksApi.util.updateQueryData('getTasks', undefined, (draft) => {
            const index = draft.findIndex((task) => task.id === id)
            if (index !== -1) draft.splice(index, 1)
          }),
        )

        try {
          await queryFulfilled
        } catch {
          patchList.undo()
        }
      },
      // No invalidation: the optimistic removal already matches the server on
      // success, and a refetch would only re-download the remaining tasks.
    }),
  }),
})

export const {
  useGetTasksQuery,
  useGetTaskQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useDeleteTaskMutation,
} = tasksApi
