import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

/** Mirrors `TaskCard`'s geometry, so the swap to real content doesn't jump. */
function TaskCardSkeleton() {
  return (
    <Card className="h-full">
      <CardHeader className="gap-2">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/3" />
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-full" />
          <Skeleton className="h-3.5 w-5/6" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-5 w-20 rounded-full" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      </CardContent>
    </Card>
  )
}

export function TaskGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      aria-busy
      aria-label="Loading tasks"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      {Array.from({ length: count }, (_, index) => (
        <TaskCardSkeleton key={index} />
      ))}
    </div>
  )
}

export function TaskTableSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div aria-busy aria-label="Loading tasks" className="rounded-xl border">
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="flex items-center gap-4 border-b p-4 last:border-b-0"
        >
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="hidden h-5 w-24 rounded-full sm:block" />
          <Skeleton className="hidden h-5 w-16 rounded-full md:block" />
          <Skeleton className="h-4 w-24" />
        </div>
      ))}
    </div>
  )
}
