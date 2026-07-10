import { z } from 'zod'

import { TASK_PRIORITIES, TASK_STATUSES } from '@/types'

/** Shared by the task form (via the RHF resolver) and the route handlers. */
export const taskDraftSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Title is required')
    .max(120, 'Title must be 120 characters or fewer'),
  description: z
    .string()
    .trim()
    .max(1000, 'Description must be 1000 characters or fewer'),
  status: z.enum(TASK_STATUSES),
  priority: z.enum(TASK_PRIORITIES),
  dueDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Due date must be a valid date'),
})

export const taskPatchSchema = taskDraftSchema.partial()

export type TaskDraftInput = z.infer<typeof taskDraftSchema>

export const credentialsSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .pipe(z.email('Enter a valid email address')),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export type CredentialsInput = z.infer<typeof credentialsSchema>
