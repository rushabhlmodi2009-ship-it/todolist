import React, { useState } from 'react'
import './Todo.css'
const Todo = () => {
    const [Task, setTask] = useState("")
    const [Todos, setTodos] = useState([])

    // Add task
    const addTask = () => {
        if (Task.trim() === "") {
            alert("Please Enter Task")
            return
        }

        setTodos([...Todos, {
            id: Date.now(),
            title: Task,
            completed: false
        }])

        setTask("")
    }

    // Delete task
    const deleteTask = (id) => {
        setTodos(Todos.filter(todo => todo.id !== id))
    }

    // Complete task
    const completeTask = (id) => {
        setTodos(Todos.map(todo =>
            todo.id === id
                ? { ...todo, completed: !todo.completed }
                : todo
        ))
    }

    return (
        <div>
            <h1>Todo App</h1>

            <input
                type="text"
                value={Task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Enter your task"
            />

            <button onClick={addTask}>Add Task</button>

            {Todos.map(todo => (
                <div key={todo.id}>
                    <span
                        style={{
                            textDecoration: todo.completed
                                ? "line-through"
                                : "none"
                        }}
                    >
                        {todo.title}
                    </span>

                    <button onClick={() => completeTask(todo.id)}>
                        Complete
                    </button>

                    <button onClick={() => deleteTask(todo.id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    )
}

export default Todo

