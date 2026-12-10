import React from "react";
import { useContext } from "react"

export const TodoContext = React.createContext({
    todo: [
        {
            id: 1,
            task: " todo",
            checked: false
        }
    ],
    addTask: (task) => {},
    update: (id, task) =>{},
    deleteTask: (id) => {},
    checked: (id) =>{}
})


export const TodoProvider = TodoContext.Provider;

export const useTodo = () =>{
    return useContext(TodoContext)
}
