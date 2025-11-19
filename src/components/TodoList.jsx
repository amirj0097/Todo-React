import TodoListitem from "./TodoListitem";


export default function TodoList({todos , deleteTodo , togleTodostatus , editTodoTitle}) {



    return (

        
        <ul className="list-reset">
            

         {
             todos.map( (todo, index) => <TodoListitem key={index} todo={todo}  deleteTodo={deleteTodo} togleTodostatus={togleTodostatus} editTodoTitle={editTodoTitle}/>)
         }

           
         
         
        </ul>
    )

}