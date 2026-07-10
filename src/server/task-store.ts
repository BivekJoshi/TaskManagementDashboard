import type { Task, TaskDraft } from '@/types'

/**
 * In-memory store standing in for a real database.
 *
 * The module instance is reused across requests within a single server process,
 * so mutations survive between calls during `next dev` and on a single-instance
 * deploy. Data resets on server restart, and a multi-instance serverless deploy
 * would see divergent copies. That is an accepted limitation of the mock.
 */

const SEED_TASKS: Task[] = [
  {
    id: 'tsk_01',
    title: 'Design the onboarding flow',
    description:
      'Map the first-run experience end to end, from the signup form through the empty dashboard state. Include the tooltips that introduce filters.',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2026-07-14',
    createdAt: '2026-07-01T09:00:00.000Z',
    updatedAt: '2026-07-08T11:30:00.000Z',
  },
  {
    id: 'tsk_02',
    title: 'Audit bundle size on the tasks route',
    description:
      'The tasks page pulls in the full icon set. Check whether tree-shaking is working and split the chart library out of the initial chunk.',
    status: 'todo',
    priority: 'medium',
    dueDate: '2026-07-20',
    createdAt: '2026-07-02T13:15:00.000Z',
    updatedAt: '2026-07-02T13:15:00.000Z',
  },
  {
    id: 'tsk_03',
    title: 'Write migration guide for the v2 API',
    description:
      'Cover the renamed status field, the new cursor pagination, and the deprecation timeline for the old endpoints.',
    status: 'completed',
    priority: 'medium',
    dueDate: '2026-07-04',
    createdAt: '2026-06-24T08:45:00.000Z',
    updatedAt: '2026-07-03T16:20:00.000Z',
  },
  {
    id: 'tsk_04',
    title: 'Fix flaky checkout integration test',
    description:
      'The payment step intermittently times out in CI. Suspect a race between the mock gateway and the redirect assertion.',
    status: 'todo',
    priority: 'high',
    dueDate: '2026-07-06',
    createdAt: '2026-06-28T10:05:00.000Z',
    updatedAt: '2026-06-28T10:05:00.000Z',
  },
  {
    id: 'tsk_05',
    title: 'Add keyboard shortcuts to the task list',
    description:
      'At minimum: `/` to focus search, `n` to open the create dialog, `Esc` to dismiss. Respect input focus so typing never triggers them.',
    status: 'todo',
    priority: 'low',
    dueDate: '2026-08-01',
    createdAt: '2026-07-05T14:00:00.000Z',
    updatedAt: '2026-07-05T14:00:00.000Z',
  },
  {
    id: 'tsk_06',
    title: 'Instrument the dashboard with page-load timings',
    description:
      'Ship real-user monitoring for LCP and INP so the redesign has a baseline to compare against.',
    status: 'in-progress',
    priority: 'medium',
    dueDate: '2026-07-11',
    createdAt: '2026-07-03T09:30:00.000Z',
    updatedAt: '2026-07-09T09:00:00.000Z',
  },
  {
    id: 'tsk_07',
    title: 'Rotate the staging database credentials',
    description:
      'Old credentials were committed to a private gist in April. Rotate, then confirm nothing in CI still references them.',
    status: 'completed',
    priority: 'high',
    dueDate: '2026-06-30',
    createdAt: '2026-06-20T11:00:00.000Z',
    updatedAt: '2026-06-29T15:45:00.000Z',
  },
  {
    id: 'tsk_08',
    title: 'Draft Q3 accessibility roadmap',
    description:
      'Prioritise the axe violations by reach. Colour contrast on the badges and the missing form labels look like the cheapest wins.',
    status: 'todo',
    priority: 'low',
    dueDate: '2026-07-28',
    createdAt: '2026-07-07T16:40:00.000Z',
    updatedAt: '2026-07-07T16:40:00.000Z',
  },
]

let tasks: Task[] = [...SEED_TASKS]
let nextId = SEED_TASKS.length + 1

function makeId(): string {
  return `tsk_${String(nextId++).padStart(2, '0')}`
}

export function listTasks(): Task[] {
  return tasks
}

export function findTask(id: string): Task | undefined {
  return tasks.find((task) => task.id === id)
}

export function createTask(draft: TaskDraft): Task {
  const now = new Date().toISOString()
  const task: Task = { ...draft, id: makeId(), createdAt: now, updatedAt: now }
  tasks = [task, ...tasks]
  return task
}

export function updateTask(
  id: string,
  patch: Partial<TaskDraft>,
): Task | undefined {
  const existing = findTask(id)
  if (!existing) return undefined

  const updated: Task = {
    ...existing,
    ...patch,
    updatedAt: new Date().toISOString(),
  }
  tasks = tasks.map((task) => (task.id === id ? updated : task))
  return updated
}

export function deleteTask(id: string): boolean {
  const before = tasks.length
  tasks = tasks.filter((task) => task.id !== id)
  return tasks.length < before
}
