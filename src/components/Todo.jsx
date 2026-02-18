import { useState, useEffect, useCallback } from "react";
import services from '../services/services.js'
import TodoItem from "./TodoItem.jsx";


const Todo = () => {
    const [items, setItems] = useState([]);

    const [itemTitle, setItemTitle] = useState("");
    const [validToken, setValidToken] = useState(true);

    const getAll = async () => {
        const res = await services.getAll();
        setItems(res);
    }

    useEffect(() => {
        getAll();
    }, [])
    

    const newTodo = (event) => {
        event.preventDefault();

        services.newTodo(itemTitle);
        getAll();
        setItemTitle("");

    }
    const logout = () => {
        services.logout();
        window.location.reload();
    }

    const handleListChange = useCallback(() => {
        getAll();
        callback();
    })

    
    return (<>
    <div className="todo-app">
    <h1 id="title">To-Do List</h1> 

    <form className="todo-input" onSubmit={newTodo}>
      <input type="text" placeholder="Add a new task…" value={itemTitle} onChange={(event) => setItemTitle(event.target.value)}/>
      <button type="submit">Add</button>
    </form>

    <ul className="todo-list">
      {
        // <TodoItem title="test" id="1"/>
        items.map(item => <TodoItem callback={handleListChange} title={item.title} id={item.id} key={item.id} />)
      }
    </ul>
    <button type="button" onClick={logout}>Log Out</button>
  </div>
    
    </>)
}
export default Todo;