import { useSelector, useDispatch } from 'react-redux';
import { removeTodo, startEditing } from '../features/todo/todoSlice'

function Todos() {
    const todos = useSelector(state => state.todos)
    const dispatch = useDispatch()

    return (
        <div className="w-full max-w-xl mx-auto mt-8 p-6 bg-[#101b17] border border-emerald-900/50 rounded-2xl shadow-xl shadow-black/20">

            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-emerald-50">My Todos</h2>

            </div>

            <ul className="space-y-3">
                
                {todos.map((todo) => (
                    <li

                        key={todo.id}
                        className="group flex items-center justify-between gap-3 p-4 bg-[#182720] border border-emerald-900/40 rounded-xl hover:border-emerald-500/40 hover:bg-[#1c3026] transition-all duration-300"
                    >
                        <div className="flex items-center gap-3 min-w-0">
                            <span className="w-2 h-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]"></span>
                            <span className="text-emerald-50 text-sm font-medium truncate">
                                {todo.text}
                            </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                            <button
                                onClick={() => dispatch(startEditing(todo.id))}
                                className="w-9 h-9 flex items-center justify-center rounded-lg text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500 hover:text-white transition-all duration-200"
                            >
                                ⁝ 
                            </button>

                            <button
                                onClick={() => dispatch(removeTodo(todo.id))}
                                className="w-9 h-9 flex items-center justify-center rounded-lg text-red-400 bg-red-500/10 hover:bg-red-500 hover:text-white transition-all duration-200"
                            >
                                ✕
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default Todos;
