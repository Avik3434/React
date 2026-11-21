import { useTodo } from "../contexts/TodoContext";
import { useState } from "react";

function TodoItem({ todo }) {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);
  const { updateTodo, deleteTodo, toggleComplete } = useTodo();

  const editTodo = () => {
    updateTodo(todo.id, {
      ...todo,
      todo: todoMsg,
    });

    setIsTodoEditable(false);
  };

  const toggleCompleted = () => {
    toggleComplete(todo.id);
  };

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-300 ${
        todo.isCompleted
          ? "border-blue-200 bg-blue-50"
          : "border-[#243B63] bg-[#14233B] hover:border-blue-500/50 hover:bg-[#192B48]"
      }`}
    >
      <input
        type="checkbox"
        className="h-4 w-4 cursor-pointer accent-blue-500"
        checked={todo.isCompleted}
        onChange={toggleCompleted}
      />

      <input
        type="text"
        className={`w-full rounded-md border px-2 py-1.5 outline-none transition-all duration-200 ${
          isTodoEditable
            ? "border-blue-400/50 bg-[#0B1628] text-white focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20"
            : "border-transparent bg-transparent"
        } ${
          todo.isCompleted
            ? "text-blue-400 line-through"
            : "text-blue-50"
        }`}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        readOnly={!isTodoEditable}
      />

      <button
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/20 bg-[#203653] text-sm transition-all duration-200 hover:border-blue-400/40 hover:bg-[#2C4A70] disabled:cursor-not-allowed disabled:opacity-40"
        onClick={() => {
          if (todo.isCompleted) return;

          if (isTodoEditable) {
            editTodo();
          } else {
            setIsTodoEditable((prev) => !prev);
          }
        }}
        disabled={todo.isCompleted}
      >
        {isTodoEditable ? "💾" : "✏️"}
      </button>

      <button
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-400/10 bg-[#35283A] text-sm transition-all duration-200 hover:border-red-400/30 hover:bg-[#492C40]"
        onClick={() => deleteTodo(todo.id)}
      >
        ❌
      </button>
    </div>
  );
}

export default TodoItem;