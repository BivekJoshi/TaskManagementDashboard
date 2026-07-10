import type { Metadata } from 'next'

import { TaskDetailView } from '@/features/tasks/task-detail-view'

export const metadata: Metadata = {
  title: 'Task details',
}

export default async function TaskDetailPage({
  params,
}: PageProps<'/tasks/[id]'>) {
  const { id } = await params
  return <TaskDetailView taskId={id} />
}
