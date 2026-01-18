import { addTodo } from '../slice.jsx';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import '../index.css';
function Add(){
    const dispatch=useDispatch();
    
    const [input,setInput]=useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submitted:", input);
        input.trim();
        if(!input)  return;
        dispatch(addTodo(input));
        setInput("");
    }

    return (
        <>
            <div> Add todo component </div>
            <form onSubmit={handleSubmit} className="space-x-3 mt-12">
                <input type="text" className="bg-gray-800 rounded border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out mr-2"
                placeholder='Add todo...' value={input} onChange={(evt)=>{
                    setInput(evt.target.value) 
                }}/>

                <button type='submit' 
                className="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none 
                hover:bg-indigo-600 rounded text-lg"
                >Add</button>

            </form>
        </>
    )
}

export default Add
