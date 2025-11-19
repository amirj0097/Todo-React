import { useState } from "react";
import TodoList from "./TodoList";
import { v4 as uuidv4 } from 'uuid';


export default function Todos() {


    const [todos, setTodos] = useState([
        {
            id: uuidv4(),
            title: 'Im not Beyranvand',
            statuc: false
        },


        {
            id: uuidv4(),
            title: 'Im am  Jahanpoor',
            statuc: false

        }
    ]);


    const [newTodoTitile, setnewTodoTitile] = useState("");


    const deleteTodoHandler = (todo) => {
        let newTodos = todos.filter((todoitem) => {

            return todo.id != todoitem.id;

        })

        setTodos(newTodos);

    }


    const togelTodostatusHandler = (todo) => {


        let newTodos = todos.map( (todoitem) => {
            if(todo.id == todoitem.id){
                todoitem.statuc =! todoitem.statuc
            }
            return todoitem;
        })

        setTodos(newTodos);

    }





    const editTodoTitleHandler = (todo , newTitlevalue) => {


        let newTodos = todos.map( (todoitem) => {
            if(todo.id == todoitem.id){
                todoitem.title = newTitlevalue
            }
            return todoitem;
        })

        setTodos(newTodos);

    }



    const onInputNewTodoChangeHandler = (Event) => {

        setnewTodoTitile(Event.target.value)

    }


    const addNewTodo = (Event) => {

        if (Event.key == 'Enter' && newTodoTitile !== "") {

            setTodos([
                ...todos,
                {
                    id: uuidv4(),
                    title: newTodoTitile,
                    statuc: false,

                }
            ])

            setnewTodoTitile = ('');


        }




    }






    return (

        <div className="flex items-center justify-center h-screen">
            <div className="w-full px-4 py-8 mx-auto shadow lg:w-1/3  bg-white">
                <div className="flex items-center mb-6">
                    <h1 className="mr-6 text-4xl font-bold text-purple-600"> TO DO APP</h1>
                </div>
                <div className="relative">
                    <input type="text" placeholder="What needs to be done today?"

                        onChange={onInputNewTodoChangeHandler}
                        onKeyDown={addNewTodo}
                        value={newTodoTitile}

                        className="w-full px-2 py-3 border rounded outline-none border-grey-600" />
                </div>

                <TodoList todos={todos} deleteTodo={deleteTodoHandler}  togleTodostatus={togelTodostatusHandler} editTodoTitle={editTodoTitleHandler}/>

            </div>
        </div>


    )

}