import {configureStore} from "@reduxjs/toolkit";
import todoReducers from './slice.jsx'

export const store =configureStore({
    reducer:todoReducers
})