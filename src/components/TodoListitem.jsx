import { useState } from "react";
import Deleticon from "./Deleticon";
import Editicon from "./Editicon";



export default function TodoListitem({ todo, deleteTodo, togleTodostatus, editTodoTitle }) {


  const [editMode, seteditMode] = useState(false);


  const editTodoHandler = (Event) => {
    if (Event.key == 'Enter') {
      editTodoTitle(todo, Event.target.value);
        seteditMode(false);
    }
  }

  return (
    <li className="relative flex items-center justify-between px-2 py-6 border-b">

      {

        editMode

          ? (
            <div className="w-full  flex item-center ">

              <input type="text" defaultValue={todo?.title} onChange={() => { }} onKeyDown={editTodoHandler} className="w-full px-4 py-2 border border-gray-400 rounded" />

              <Deleticon className="ml-2" onClick={() => seteditMode(false)} />

            </div>
          )
          : (
            <div className="flex items-center">
              <div>
                <input type="checkbox" checked={todo?.statuc} onChange={() => togleTodostatus(todo)} className="" />
                <p className={`inline-block mt-1 ml-2 text-gray-600 ${todo?.statuc ? 'line-through' : ''}`}>{todo?.title}</p>
              </div>
              <button type="button" className="absolute right-0 flex items-center space-x-1">

                <Editicon onClick={() => seteditMode(true)} />

                <Deleticon onClick={() => deleteTodo(todo)} />

              </button>
            </div>
          )


      }

    </li>
  )

}