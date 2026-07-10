'use client'

import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownNarrowWideIcon,
  ArrowUpNarrowWideIcon,
  LayoutGridIcon,
  SearchIcon,
  TableIcon,
  XIcon,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { PRIORITY_LABELS, SEARCH_DEBOUNCE_MS, STATUS_LABELS } from '@/constants'
import { useDebouncedValue } from '@/hooks'
import { fadeIn } from '@/lib/motion'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  filtersReset,
  hasActiveFilters,
  priorityFilterChanged,
  searchChanged,
  sortOrderToggled,
  statusFilterChanged,
} from '@/store/slices/filtersSlice'
import { taskViewChanged } from '@/store/slices/preferencesSlice'
import { TASK_PRIORITIES, TASK_STATUSES } from '@/types'

export function TaskFiltersBar() {
  const dispatch = useAppDispatch()
  const filters = useAppSelector((state) => state.filters)
  const taskView = useAppSelector((state) => state.preferences.taskView)

  // The input holds its own value so typing never round-trips through Redux;
  // only the settled value is dispatched. Seeded from the persisted filter.
  const [draft, setDraft] = useState(filters.search)
  const debouncedDraft = useDebouncedValue(draft, SEARCH_DEBOUNCE_MS)
  const searchRef = useRef<HTMLInputElement>(null)

  // Adjusting state during render, rather than in an effect, so the input never
  // paints a stale value: `filtersReset` can fire from the empty state on the
  // task list, not just the Clear button here.
  const [lastStoreSearch, setLastStoreSearch] = useState(filters.search)
  if (filters.search !== lastStoreSearch) {
    setLastStoreSearch(filters.search)
    if (filters.search === '') setDraft('')
  }

  useEffect(() => {
    if (debouncedDraft !== filters.search) {
      dispatch(searchChanged(debouncedDraft))
    }
    // `filters.search` is read but intentionally not a dependency: including it
    // would re-run this whenever the store changed from elsewhere, undoing the
    // reset we just synced above.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedDraft, dispatch])

  // `/` focuses search, the way most task tools behave.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable

      if (event.key === '/' && !isTyping) {
        event.preventDefault()
        searchRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const showClear = hasActiveFilters(filters)
  const ascending = filters.sortOrder === 'asc'

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <SearchIcon
          className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
          aria-hidden
        />
        <Input
          ref={searchRef}
          type="search"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Search tasks by title…   (press /)"
          aria-label="Search tasks by title"
          className="pl-9"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Select
          value={filters.status}
          onValueChange={(value) =>
            dispatch(statusFilterChanged(value as typeof filters.status))
          }
        >
          <SelectTrigger className="w-34" aria-label="Filter by status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {TASK_STATUSES.map((status) => (
              <SelectItem key={status} value={status}>
                {STATUS_LABELS[status]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.priority}
          onValueChange={(value) =>
            dispatch(priorityFilterChanged(value as typeof filters.priority))
          }
        >
          <SelectTrigger className="w-34" aria-label="Filter by priority">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All priorities</SelectItem>
            {TASK_PRIORITIES.map((priority) => (
              <SelectItem key={priority} value={priority}>
                {PRIORITY_LABELS[priority]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              onClick={() => dispatch(sortOrderToggled())}
              aria-label={`Sort by due date, ${ascending ? 'soonest' : 'latest'} first`}
            >
              {ascending ? (
                <ArrowUpNarrowWideIcon className="size-4" aria-hidden />
              ) : (
                <ArrowDownNarrowWideIcon className="size-4" aria-hidden />
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            Due date: {ascending ? 'soonest first' : 'latest first'}
          </TooltipContent>
        </Tooltip>

        <div className="bg-muted flex items-center rounded-md p-0.5">
          {(
            [
              ['grid', LayoutGridIcon, 'Grid view'],
              ['table', TableIcon, 'Table view'],
            ] as const
          ).map(([view, Icon, label]) => (
            <Button
              key={view}
              variant="ghost"
              size="icon"
              aria-label={label}
              aria-pressed={taskView === view}
              onClick={() => dispatch(taskViewChanged(view))}
              className={cnView(taskView === view)}
            >
              <Icon className="size-4" aria-hidden />
            </Button>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {showClear ? (
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <Button
                variant="ghost"
                onClick={() => dispatch(filtersReset())}
                className="text-muted-foreground"
              >
                <XIcon className="size-4" aria-hidden />
                Clear
              </Button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  )
}

function cnView(active: boolean): string {
  return active
    ? 'bg-background text-foreground size-8 shadow-sm hover:bg-background'
    : 'text-muted-foreground size-8 hover:bg-transparent'
}
