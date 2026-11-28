import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
    todos: [{
        id: 1,
        text: 'hello world'
    }],
    editingTodoId: null,
    draftText: ''
}

const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo = { 
                id: nanoid(),
                text: action.payload
            }

            state.todos.push(todo)
            state.draftText = ''
        },

        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)

            if (state.editingTodoId === action.payload) {
                state.editingTodoId = null
                state.draftText = ''
            }
        },

        startEditing: (state, action) => {
            state.editingTodoId = action.payload
            state.draftText = state.todos.find((todo) => todo.id === action.payload)?.text ?? ''
        },

        setDraftText: (state, action) => {
            state.draftText = action.payload
        },

        updateTodo: (state, action) => {
            const todo = state.todos.find((todo) => todo.id === action.payload.id)

            if (todo) todo.text = action.payload.text

            state.editingTodoId = null
            state.draftText = ''
        }
    }
})

export const {addTodo, removeTodo, setDraftText, startEditing, updateTodo} = todoSlice.actions

export default todoSlice.reducer
