import { useState, useEffect } from "react";
import services from "../services/services";


const TodoItem = ({callback, title, id}) => {
    const [isChecked, setIsChecked] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editedValue, setEditedValue] = useState(title);

    const handleEdit = () => {
        setIsEditing(true);
    }
    const finishEditing = async (id) => {
        //if a blank edit value is given, edit is false
        const edit = await services.finishEditing(id, editedValue);
        
        if (edit) {
            setIsEditing(false);
            callback();
        }
    }

    const handleDelete = async (id) => {
        await services.handleDelete(id);
        callback();
    }

    const toggleTodo = (id) => {
        setIsChecked(!isChecked);
        services.toggleTodo(id, isChecked);
        console.log("tgest')");
    }

    
    return (
        <li className="todo-item">
            <input type="checkbox" checked={isChecked} onClick={() => toggleTodo(id)}/>
            {isEditing
            ?<input 
            onChange={(event) => {setEditedValue(event.target.value)}}
            onKeyDown={(event) => {
                if (event.key == "Enter") {
                    finishEditing(id);
                }
            }}
            onBlur={() => finishEditing(id)}
            value={editedValue} 
            autoFocus
            style={{ width: "70%" }}
            />
            :<span onClick={() => toggleTodo(id)}>{title}</span>}
            
            <button onClick={handleEdit}>✎</button>
            <button onClick={() => handleDelete(id)}>✕</button>

        </li>
    )
}
export default TodoItem;