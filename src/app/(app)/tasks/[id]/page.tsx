import type { Metadata } from 'next'

import { TaskDetailView } from '@/features/tasks/task-detail-view'

export const metadata: Metadata = {
  title: 'Task details',
}

/** `params` is a Promise in this version of Next.js and must be awaited. */
export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <TaskDetailView taskId={id} />
}
