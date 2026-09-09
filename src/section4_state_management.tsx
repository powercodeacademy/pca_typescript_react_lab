import React, { useState } from "react"

// Step 1: Create type definitions
// TODO: Create a union type called Status with values: "idle" | "loading" | "success" | "error"
// TODO: Create an interface called Task with: id (string), title (string), completed (boolean)
type Status = "idle" | "loading" | "success" | "error"
interface Task {
  id: string
  title: string
  completed: boolean
  planet: string
}

type Planet = "mercury" | "venus" | "earth" | "mars" | "jupiter" | "saturn" | "uranus" | "neptune"

export function TaskManager() {
  // Step 2: Add TypeScript types to these useState hooks

  // TODO: Add explicit type annotation - this should be useState<number>
  const [taskCount, setTaskCount] = useState<number>(0)

  // TODO: Add type annotation using your Status union type
  const [status, setStatus] = useState<Status>("idle")

  const [selectedPlanet, setSelectedPlanet] = useState<Planet>("earth")
  const [tasks, setTasks] = useState<Task[]>([])

  // Helper functions (already properly typed - don't change these)
  const incrementCount = (): void => {
    setTaskCount(prev => prev + 1)
  }

  const updateStatus = (newStatus: string): void => {
    setStatus(newStatus as Status)
  }

  const addTask = (): void => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: `Task ${tasks.length + 1}`,
      completed: false,
      planet: selectedPlanet,
    }
    setTasks(prev => [...prev, newTask])
  }

  const toggleTask = (id: string): void => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const planets: Planet[] = [
    "mercury",
    "venus",
    "earth",
    "mars",
    "jupiter",
    "saturn",
    "uranus",
    "neptune",
  ]

  return (
    <div>
      <h1>Task Manager</h1>

      <div>
        <h2>Task Count: {taskCount}</h2>
        <button onClick={incrementCount}>Increment Count</button>
      </div>

      <div>
        <h2>Status: {status}</h2>
        <button onClick={() => updateStatus("loading")}>Set Loading</button>
        <button onClick={() => updateStatus("success")}>Set Success</button>
        <button onClick={() => updateStatus("error")}>Set Error</button>
      </div>

      <div>
        <h2>Tasks ({tasks.length})</h2>

        <label htmlFor="planet-select">Planet:</label>
        <select
          id="planet-select"
          value={selectedPlanet}
          onChange={(e) => {
            const planet = e.target.value as Planet
            setSelectedPlanet(planet)
          }}
        >
          {planets.map((planet) => (
            <option key={planet} value={planet}>
              {planet}
            </option>
          ))}
        </select>

        <button onClick={addTask}>Add Task</button>
        {tasks.map((task) => (
          <div key={task.id}>
            <span>
              {task.title} ({task.planet}) - {task.completed ? "✓" : "○"}
            </span>
            <button onClick={() => toggleTask(task.id)}>Toggle</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TaskManager
