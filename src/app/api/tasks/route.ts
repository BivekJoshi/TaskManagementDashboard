import { NextResponse } from 'next/server'

import { taskDraftSchema } from '@/lib/validation'
import { createTask, listTasks } from '@/server/task-store'

/** Enough delay for skeletons to be visible without feeling broken. */
const LATENCY_MS = 400

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function GET() {
  await sleep(LATENCY_MS)
  return NextResponse.json(listTasks())
}

export async function POST(request: Request) {
  await sleep(LATENCY_MS)

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { message: 'Malformed JSON body' },
      { status: 400 },
    )
  }

  const parsed = taskDraftSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      {
        message: 'Invalid task payload',
        issues: parsed.error.issues.map((issue) => issue.message),
      },
      { status: 422 },
    )
  }

  return NextResponse.json(createTask(parsed.data), { status: 201 })
}
