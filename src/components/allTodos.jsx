import { removeTodo, toggleTodo } from '../slice.jsx';
import { useSelector, useDispatch } from 'react-redux';

const AllTodos = () => {
  const todos = useSelector(state => state.todos);
  console.log(todos);
  const dispatch = useDispatch();

  return (
    <>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded text-white">
            {todo.text}
            <div className='flex'>
              <button className="text-white bg-red-500 border-0 py-1 px-4 focus:outline-none hover:bg-red-600 rounded text-md m-1" onClick={(evt) => dispatch(removeTodo(todo.id))}>Delete</button>
              <button className="text-white bg-red-500 border-0 py-1 px-4 focus:outline-none hover:bg-red-600 rounded text-md m-1" onClick={(evt) => dispatch(toggleTodo(todo.id))}>{todo.completed ? "Done" : "To-do"}</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

export default AllTodos
