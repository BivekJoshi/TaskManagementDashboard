import { NextResponse } from 'next/server'

import { taskDraftSchema } from '@/lib/validation'
import { LATENCY_MS, delay, readJsonBody } from '@/server/http'
import { createTask, listTasks } from '@/server/task-store'

export async function GET() {
  await delay(LATENCY_MS)
  return NextResponse.json(listTasks())
}

export async function POST(request: Request) {
  await delay(LATENCY_MS)

  const { data, error } = await readJsonBody(request, taskDraftSchema)
  if (error) return error

  return NextResponse.json(createTask(data), { status: 201 })
}
