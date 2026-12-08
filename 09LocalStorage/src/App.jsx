import { useState } from 'react'
import { TodoProvider } from './Context/Todo'
import { TodoContext, useTodo } from "./TodoContext";

function App() {
  const [todos , setTodos] = useState([])

  const addTask = (task) => {
    setTodos((prev) => [{ id: Date.now(), ...task }, ...prev]);
  };
  const update = (id, task) =>{
    setTodos((prev) => prev.map((prevTask) => (prevTask.id === id ? task : prevTask )))
  }
  const deleteTask = (id) => {
    setTodos((prev) => prev.filter((task) => task.id !== id))
  }

  return (
    <>
    <TodoProvider value={{addTask, todos, deleteTask, update, checked}}>
      <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                    </div>
                </div>
            </div>
    </TodoProvider>
    </>
  )
}

export default App
