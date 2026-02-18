import { useState } from "react";
import services from '../services/services.js'

const Login = () => {
    const API = "http://localhost:3000";
    const [newUser, setnewUser] = useState("");    
    const [newPassword, setnewPassword] = useState("");    

    const handleLogin = (event) => {
        event.preventDefault();

        services.loginOrRegister(newUser, newPassword, "login");     
        window.location.reload();   
    }

    const handleRegister = () => {
        services.loginOrRegister(newUser, newPassword, "register");
        window.location.reload();
    }

    return (
    <div className="todo-app">
        <h1>Register/Login</h1>
        <form className="login-input" id="loginForm" onSubmit={handleLogin}>
            <input type="text" id="username" placeholder="Username" value={newUser} onChange={(event) => setnewUser(event.target.value)} required />
            <input type="password" id="password" placeholder="Password" value={newPassword} onChange={(event) => setnewPassword(event.target.value)} required />
            
            <button type="submit">Login</button>
            <button type="button" id="registerBtn" onClick={handleRegister}>Register</button>

            <p id="error"></p>
        </form>
    </div>
    )
}

export default Login;