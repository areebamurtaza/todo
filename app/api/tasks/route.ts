import { NextResponse } from 'next/server'
import { db } from '../../../lib/db'

// GET: Fetch all tasks with assigned-user details
export async function GET() {
  try {
    const tasks = await db.task.findMany({
      include: { user: true },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(tasks, { status: 200 })
  } catch (error: any) {
    console.error('Error fetching tasks:', error)
    return NextResponse.json(
      { error: `Tasks API Failed: ${error.message || String(error)}` }, 
      { status: 500 }
    )
  }
}

// POST: Create a task and assign to a user
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { title, userId, status, priority } = body

    if (!title || !userId) {
      return NextResponse.json({ error: 'Title and userId are required fields.' }, { status: 400 })
    }

    const userExists = await db.user.findUnique({ where: { id: userId } })
    if (!userExists) {
      return NextResponse.json({ error: 'Assigned user does not exist.' }, { status: 404 })
    }

    const newTask = await db.task.create({
      data: {
        title,
        userId,
        status: status || 'PENDING',
        priority: priority || 'MEDIUM',
      },
      include: { user: true }
    })

    return NextResponse.json(newTask, { status: 201 })
  } catch (error: any) {
    console.error('Error creating task:', error)
    return NextResponse.json(
      { error: `Task Creation Failed: ${error.message || String(error)}` }, 
      { status: 500 }
    )
  }
}