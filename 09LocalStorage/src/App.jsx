
import { useState, useEffect } from 'react'
import { TodoProvider } from './Context/Todo'
import TodoForm from '../Components/Form'
import TodoItem from '../Components/Items'

function App() {
    const [todo, setTodos] = useState([])

    const addTask = (task) => {
        setTodos((prev) => [
            { id: Date.now(), ...task },
            ...prev
        ])
    }

    const update = (id, task) => {
        setTodos((prev) =>
            prev.map((prevTask) =>
                prevTask.id === id
                    ? { ...task, id }
                    : prevTask
            )
        )
    }

    const deleteTask = (id) => {
        setTodos((prev) =>
            prev.filter((task) => task.id !== id)
        )
    }

    const checked = (id) => {
        setTodos((prev) =>
            prev.map((prevTask) =>
                prevTask.id === id
                    ? { ...prevTask, checked: !prevTask.checked }
                    : prevTask
            )
        )
    }

    useEffect(() => {
        const todo = JSON.parse(localStorage.getItem("todo"))

        if (todo && todo.length > 0) {
            setTodos(todo)
        }
    }, [])

    useEffect(() => {
        localStorage.setItem("todo", JSON.stringify(todo))
    }, [todo])

    return (
        <>
            <TodoProvider value={{ addTask, todo, deleteTask, update, checked }}>
                <div className="bg-[#172842] min-h-screen py-8">
                    <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">

                        <h1 className="text-2xl font-bold text-center mb-8 mt-2">
                            Manage Your Todos
                        </h1>

                        <div className="mb-4">
                            <TodoForm />
                        </div>

                        <div className="flex flex-wrap gap-y-3">
                            {todo.map((todoItem) => (
                                <TodoItem
                                    key={todoItem.id}
                                    todo={todoItem}
                                />
                            ))}
                        </div>

                    </div>
                </div>
            </TodoProvider>
        </>
    )
}

export default App
