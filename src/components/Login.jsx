import { useState } from "react";
import services from '../services/services.js'

const Login = () => {
    const API = "http://localhost:3000";
    const [newUser, setnewUser] = useState("");    
    const [newPassword, setnewPassword] = useState("");    
    const [errorMessage, setErrorMessage] = useState(false);
    

    const handleLogin = async (event) => {
        event.preventDefault();

        const err = await services.loginOrRegister(newUser, newPassword, "login");     
        if (err == "error") {
            setErrorMessage("Invalid Credentials");
        }
        else {
            setErrorMessage("");
            window.location.reload();
            
        }
    }

    const handleRegister = async () => {
        const err = await services.loginOrRegister(newUser, newPassword, "register");    
        console.log(err); 
        if (err == "error") {
            setErrorMessage("Username already exists");
        }
        else {
            setErrorMessage("");
            window.location.reload();
            
        }
    }


    return (
    <div className="todo-app">
        <h1>Register/Login</h1>
        <form className="login-input" id="loginForm" onSubmit={handleLogin}>
            <input type="text" id="username" placeholder="Username" value={newUser} onChange={(event) => setnewUser(event.target.value)} required />
            <input type="password" id="password" placeholder="Password" value={newPassword} onChange={(event) => setnewPassword(event.target.value)} required />
            
            <button type="submit">Login</button>
            <button type="button" id="registerBtn" onClick={handleRegister}>Register</button>

            <p id="error">{errorMessage}</p>
        </form>
    </div>
    )
}

export default Login;