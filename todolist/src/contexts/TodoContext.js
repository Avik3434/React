import { createContext, useContext } from "react";

export const TodoContext = createContext({
    todos: [
        {
            id: 1,
            todo: 'Todo msg',
            isCompleted: false
        },
    ],
    addTodo: () => {},
    updateTodo: () => {},
    toggleComplete: () => {},
    deleteTodo: () => {}
});

// useContext always needs a context in this case which is todocontext
export const useTodo = () => {
    return useContext(TodoContext);
}

export const TodoContextProdiver = TodoContext.Provider;
