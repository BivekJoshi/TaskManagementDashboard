import { MobileSidebar, Sidebar } from '@/components/layout/sidebar'
import { TaskDeleteDialog } from '@/features/tasks/task-delete-dialog'
import { TaskFormDialog } from '@/features/tasks/task-form-dialog'

/**
 * Chrome shared by every authenticated route. The task dialogs live here rather
 * than in each page, so a card on the dashboard and a row on the tasks page open
 * the same instance, driven by the ui slice.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-1">
      <Sidebar />
      <MobileSidebar />

      <div className="flex min-w-0 flex-1 flex-col">{children}</div>

      <TaskFormDialog />
      <TaskDeleteDialog />
    </div>
  )
}
