
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, setDraftText, updateTodo } from '../features/todo/todoSlice'

function AddTodo() {

    const dispatch = useDispatch()
    const editingTodoId = useSelector((state) => state.editingTodoId)
    const input = useSelector((state) => state.draftText)

    const addTodoHandler = (e) => {
        e.preventDefault()

        if (!input.trim()) return

        if (editingTodoId !== null) {
            dispatch(updateTodo({ id: editingTodoId, text: input.trim() }))
        } else {
            dispatch(addTodo(input.trim()))
        }
    }

    return (
        <div className="w-full flex justify-center px-5">

            <div className="w-full max-w-xl">

                <div className="mb-8">

                    <h1 className="text-4xl font-bold tracking-tight text-green-900 mb-3">
                        Stay focused
                    </h1>

                    <p className="text-[#84958a] text-sm">
                        A clear mind starts with an organized day.
                    </p>
                </div>

                <div className="bg-[#121c16] border border-[#26382c] rounded-2xl p-6 sm:p-8">

                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-lg font-semibold text-white">
                                Create a task
                            </h2>
                            <p className="text-xs text-[#718378] mt-1">
                                What's on your mind today?
                            </p>
                        </div>

                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-lg">
                            +
                        </div>
                    </div>

                    <form onSubmit={addTodoHandler} className="space-y-4">

                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Write something you need to do..."
                                value={input}
                                onChange={(e) => dispatch(setDraftText(e.target.value))}
                                className="w-full bg-[#0c1510] border border-[#304638] rounded-xl px-4 py-4 text-sm text-white placeholder:text-[#64776a] outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-[#07110a] font-semibold text-sm py-3.5 rounded-xl transition-all duration-200 active:scale-[0.98]"
                        >
                            <span>+</span>
                            {editingTodoId ? 'Save changes' : 'Add to my task'}
                        </button>

                    </form>

                </div>

                <p className="text-center text-xs text-[#536459] mt-6">
                    Small steps. Consistent progress.
                </p>

            </div>
        </div>
    )
}

export default AddTodo
