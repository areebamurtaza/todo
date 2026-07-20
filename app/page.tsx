"use client"

import { useState, useEffect } from "react"

interface User {
  id: string
  name: string
  email: string
}

interface Task {
  id: string
  title: string
  status: string
  priority: string
  userId: string
  user: User
}

export default function Home() {
  const [users, setUsers] = useState<User[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const [userName, setUserName] = useState("")
  const [userEmail, setUserEmail] = useState("")

  const [taskTitle, setTaskTitle] = useState("")
  const [taskUserId, setTaskUserId] = useState("")
  const [taskStatus, setTaskStatus] = useState("PENDING")
  const [taskPriority, setTaskPriority] = useState("MEDIUM")

  const [errorMessage, setErrorMessage] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  const fetchData = async () => {
    setIsLoading(true)
    setErrorMessage("")
    try {
      const [usersResponse, tasksResponse] = await Promise.all([
        fetch("/api/users"),
        fetch("/api/tasks"),
      ])

      const usersData = await usersResponse.json()
      const tasksData = await tasksResponse.json()

      if (!usersResponse.ok) {
        throw new Error(usersData.error || "Failed to load users.")
      }
      if (!tasksResponse.ok) {
        throw new Error(tasksData.error || "Failed to load tasks.")
      }

      setUsers(usersData)
      setTasks(tasksData)
    } catch (err: any) {
      setErrorMessage(err.message || "An error occurred while fetching data.")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage("")
    setSuccessMessage("")

    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: userName, email: userEmail }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Failed to create user.")
      }

      setSuccessMessage(`User "${data.name}" successfully created!`)
      setUserName("")
      setUserEmail("")
      fetchData()
    } catch (err: any) {
      setErrorMessage(err.message)
    }
  }

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage("")
    setSuccessMessage("")

    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: taskTitle,
          userId: taskUserId,
          status: taskStatus,
          priority: taskPriority,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Failed to create task.")
      }

      setSuccessMessage(`Task "${data.title}" assigned successfully!`)
      setTaskTitle("")
      setTaskUserId("")
      setTaskStatus("PENDING")
      setTaskPriority("MEDIUM")
      fetchData()
    } catch (err: any) {
      setErrorMessage(err.message)
    }
  }

  const handleDeleteTask = async (id: string) => {
    setErrorMessage("")
    setSuccessMessage("")

    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: "DELETE",
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Failed to delete task.")
      }

      setSuccessMessage("Task deleted successfully.")
      fetchData()
    } catch (err: any) {
      setErrorMessage(err.message)
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-12 text-slate-800">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="border-b border-slate-200 pb-4">
          <h1 className="text-3xl font-bold tracking-tight">Task Management Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage network users and assign relational system operations.</p>
        </div>

        {errorMessage && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg font-medium">
            ⚠️ Error: {errorMessage}
          </div>
        )}
        {successMessage && (
          <div className="p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg font-medium">
            ✅ Success: {successMessage}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 text-slate-900">Add New User</h2>
            <form onSubmit={handleCreateUser} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-600">Full Name</label>
                <input
                  type="text"
                  required
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-600">Email Address</label>
                <input
                  type="email"
                  required
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-medium py-2 rounded-md hover:bg-blue-700 transition"
              >
                Create User Profile
              </button>
            </form>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 text-slate-900">Assign New Task</h2>
            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-600">Task Title</label>
                <input
                  type="text"
                  required
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="Configure build runner files"
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-600">Assign to User</label>
                <select
                  required
                  value={taskUserId}
                  onChange={(e) => setTaskUserId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Choose Assigned Profile --</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name} ({user.email})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1 text-slate-600">Status</label>
                  <select
                    value={taskStatus}
                    onChange={(e) => setTaskStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="PENDING">Pending</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-slate-600">Priority</label>
                  <select
                    value={taskPriority}
                    onChange={(e) => setTaskPriority(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-slate-900 text-white font-medium py-2 rounded-md hover:bg-slate-800 transition"
              >
                Dispatch Task
              </button>
            </form>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
            <h2 className="text-lg font-semibold text-slate-900">Registered Users List</h2>
          </div>
          <div className="p-6">
            {users.length === 0 ? (
              <p className="text-slate-400 text-sm text-center">No users registered yet.</p>
            ) : (
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {users.map((user) => (
                  <div key={user.id} className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                    <div className="font-semibold text-slate-800">{user.name}</div>
                    <div className="text-xs text-slate-500 truncate">{user.email}</div>
                    <div className="text-[10px] text-slate-400 mt-1 font-mono select-all">ID: {user.id}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
            <h2 className="text-xl font-semibold text-slate-900">Active Task Matrix</h2>
          </div>

          {isLoading ? (
            <div className="p-12 text-center text-slate-500 font-medium">
              Synchronizing with local database instance...
            </div>
          ) : tasks.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              No tasks found. Add users and dispatch operational tasks above to populate this grid.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-xs font-semibold uppercase text-slate-600 border-b border-slate-200">
                    <th className="px-6 py-3">Task Title</th>
                    <th className="px-6 py-3">Assigned Team Member</th>
                    <th className="px-6 py-3">Status Flags</th>
                    <th className="px-6 py-3">Priority Level</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {tasks.map((task) => (
                    <tr key={task.id} className="hover:bg-slate-50/70 transition">
                      <td className="px-6 py-4 font-medium text-slate-900">{task.title}</td>
                      <td className="px-6 py-4 text-slate-600">
                        <div>{task.user?.name || "Unassigned"}</div>
                        <div className="text-xs text-slate-400">{task.user?.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold tracking-wider ${
                          task.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                          task.status === 'IN_PROGRESS' ? 'bg-amber-100 text-amber-800' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {task.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold tracking-wider ${
                          task.priority === 'HIGH' ? 'bg-red-100 text-red-800' :
                          task.priority === 'MEDIUM' ? 'bg-blue-100 text-blue-800' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {task.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleDeleteTask(task.id)}
                          className="text-red-600 font-semibold hover:text-red-800 hover:underline transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </main>
  )
}