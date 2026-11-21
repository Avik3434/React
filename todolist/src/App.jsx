import { useState, useEffect } from 'react'
import './App.css'
import { TodoContextProdiver } from './contexts'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItems'

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = JSON.parse(localStorage.getItem('todos'))
      return Array.isArray(savedTodos) ? savedTodos : []
    } catch {
      return []
    }
  })

  const addTodo = function (todo) {
    setTodos((prev) => [{
      id: Date.now(),
      ...todo
    }, ...prev])
  }

  const updateTodo = function (id, todo) {
    setTodos((prev) => prev.map((prevTodo) => (
      prevTodo.id === id ? todo : prevTodo
    )))
  }

  const deleteTodo = function (id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const toggleComplete = function (id) {
    setTodos((prev) => prev.map((prevTodo) => prevTodo.id === id ? { ...prevTodo, isCompleted: !prevTodo.isCompleted } : prevTodo))
  }

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])
  
  return (
    <TodoContextProdiver value={{ todos, addTodo, updateTodo, toggleComplete, deleteTodo }}>
      
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-3xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            
              {
                todos.map((todo) => (

                  <div key={todo.id} className='w-full'>
                    <TodoItem todo={todo} />

                  </div>
                ))
              }
            
          </div>
        </div>
      </div>
    </TodoContextProdiver>
  )
}

export default App
