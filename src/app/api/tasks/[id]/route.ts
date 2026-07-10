import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import { taskPatchSchema } from '@/lib/validation'
import { deleteTask, findTask, updateTask } from '@/server/task-store'

const LATENCY_MS = 400

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const notFound = () =>
  NextResponse.json({ message: 'Task not found' }, { status: 404 })

export async function GET(
  _request: NextRequest,
  context: RouteContext<'/api/tasks/[id]'>,
) {
  await sleep(LATENCY_MS)

  const { id } = await context.params
  const task = findTask(id)
  return task ? NextResponse.json(task) : notFound()
}

export async function PATCH(
  request: NextRequest,
  context: RouteContext<'/api/tasks/[id]'>,
) {
  await sleep(LATENCY_MS)

  const { id } = await context.params

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { message: 'Malformed JSON body' },
      { status: 400 },
    )
  }

  const parsed = taskPatchSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      {
        message: 'Invalid task payload',
        issues: parsed.error.issues.map((issue) => issue.message),
      },
      { status: 422 },
    )
  }

  const updated = updateTask(id, parsed.data)
  return updated ? NextResponse.json(updated) : notFound()
}

export async function DELETE(
  _request: NextRequest,
  context: RouteContext<'/api/tasks/[id]'>,
) {
  await sleep(LATENCY_MS)

  const { id } = await context.params
  return deleteTask(id) ? new NextResponse(null, { status: 204 }) : notFound()
}
