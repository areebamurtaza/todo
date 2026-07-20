import { NextResponse } from 'next/server'
import { db } from '../../../../lib/db'

// DELETE: Remove a task from the database
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params
    const id = resolvedParams?.id

    // Check if parameter is being passed correctly
    if (!id) {
      return NextResponse.json(
        { error: 'Delete Failed: Task ID parameter is missing or undefined in the request URL.' }, 
        { status: 400 }
      )
    }

    // Verify if record exists in PostgreSQL before attempting deletion
    const taskExists = await db.task.findUnique({ where: { id } })
    if (!taskExists) {
      return NextResponse.json(
        { error: 'Delete Failed: Target task could not be found in the database.' }, 
        { status: 404 }
      )
    }

    await db.task.delete({ where: { id } })
    return NextResponse.json({ message: 'Task deleted successfully' }, { status: 200 })
  } catch (error: any) {
    console.error('Error deleting task:', error)
    return NextResponse.json(
      { error: `Delete API System Crash: ${error.message || String(error)}` }, 
      { status: 500 }
    )
  }
}

// PUT: Update a task's title, status, or priority
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params
    const id = resolvedParams?.id

    if (!id) {
      return NextResponse.json({ error: 'Update Failed: Task ID parameter is missing.' }, { status: 400 })
    }

    const body = await request.json()
    const { title, status, priority } = body

    const taskExists = await db.task.findUnique({ where: { id } })
    if (!taskExists) {
      return NextResponse.json({ error: 'Update Failed: Task not found.' }, { status: 404 })
    }

    const updatedTask = await db.task.update({
      where: { id },
      data: { title, status, priority },
    })

    return NextResponse.json(updatedTask, { status: 200 })
  } catch (error: any) {
    console.error('Error updating task:', error)
    return NextResponse.json(
      { error: `Update API System Crash: ${error.message || String(error)}` }, 
      { status: 500 }
    )
  }
}