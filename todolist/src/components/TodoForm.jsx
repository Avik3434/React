import {useState} from 'react';
import {useTodo} from '../contexts/TodoContext'

function TodoForm() {
    const [todo, setTodo] = useState("")
    const {addTodo} = useTodo()

    const add = (e) => {
        e.preventDefault()

        const trimmedTodo = todo.trim()

        if (!trimmedTodo){
            return 
        } else {
            addTodo({
                todo: trimmedTodo,
                isCompleted: false
            })
        }
        setTodo("")
    }

    return (
        <form onSubmit={add} className="flex w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-200 focus-within:border-green-500 focus-within:ring-4 focus-within:ring-green-500/10">
            <input
                value={todo}
                type="text"
                placeholder="Write your next task..."
                className="w-full bg-transparent px-4 py-3.5 text-lg text-gray-800 placeholder:text-gray-400 outline-none"
                onChange={(e) => setTodo(e.target.value)}
            />
            <button
                type="submit"
                className="shrink-0 bg-blue-600 px-7 text-lg font-semibold text-white transition-colors duration-200 hover:bg-blue-700 active:bg-blue-800"
            >
                Add Todo
            </button>
        </form>
    );
}

export default TodoForm;

