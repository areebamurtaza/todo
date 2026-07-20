import { NextResponse } from 'next/server'
import { db } from '../../../lib/db'

// GET: Fetch all users
export async function GET() {
  try {
    const users = await db.user.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(users, { status: 200 })
  } catch (error: any) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { error: `Users API Failed: ${error.message || String(error)}` }, 
      { status: 500 }
    )
  }
}

// POST: Create a new user
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email } = body

    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required fields.' }, { status: 400 })
    }

    const existingUser = await db.user.findUnique({ where: { email } })
    if (existingUser) {
      return NextResponse.json({ error: 'A user with this email already exists.' }, { status: 409 })
    }

    const newUser = await db.user.create({
      data: { name, email },
    })

    return NextResponse.json(newUser, { status: 201 })
  } catch (error: any) {
    console.error('Error creating user:', error)
    return NextResponse.json(
      { error: `User Creation Failed: ${error.message || String(error)}` }, 
      { status: 500 }
    )
  }
}