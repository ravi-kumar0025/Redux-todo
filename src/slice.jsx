import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [{
        id: 1,
        text: "Hello World",
        completed: false,
    }],
};
export const todoSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        addTodo: (state, action) => {
           const  newTodo = {
                id: nanoid(),
                text: action.payload,
                completed: false,
            }
            state.todos.push(newTodo);
        },
        removeTodo:(state,action)=>{
            const id=action.payload;
            state.todos=state.todos.filter((todo)=>todo.id!==id);
        },
        toggleTodo:(state,action)=>{
            const id=action.payload;
            const todo=state.todos.find((todo)=>todo.id===id);
            todo.completed=!todo.completed;
        }
    }
});

export const { addTodo, removeTodo, toggleTodo } = todoSlice.actions;
export default todoSlice.reducer;