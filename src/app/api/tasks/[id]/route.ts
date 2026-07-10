import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import { taskPatchSchema } from '@/lib/validation'
import { LATENCY_MS, delay, jsonError, readJsonBody } from '@/server/http'
import { deleteTask, findTask, updateTask } from '@/server/task-store'

const taskNotFound = () => jsonError('Task not found', 404)

export async function GET(
  _request: NextRequest,
  context: RouteContext<'/api/tasks/[id]'>,
) {
  await delay(LATENCY_MS)

  const { id } = await context.params
  const task = findTask(id)
  return task ? NextResponse.json(task) : taskNotFound()
}

export async function PATCH(
  request: NextRequest,
  context: RouteContext<'/api/tasks/[id]'>,
) {
  await delay(LATENCY_MS)

  const { id } = await context.params

  const { data, error } = await readJsonBody(request, taskPatchSchema)
  if (error) return error

  const updated = updateTask(id, data)
  return updated ? NextResponse.json(updated) : taskNotFound()
}

export async function DELETE(
  _request: NextRequest,
  context: RouteContext<'/api/tasks/[id]'>,
) {
  await delay(LATENCY_MS)

  const { id } = await context.params
  return deleteTask(id)
    ? new NextResponse(null, { status: 204 })
    : taskNotFound()
}
