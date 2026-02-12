import { useState } from "react"
import Login from "./components/Login"
import Todo from "./components/Todo"
import "./styles.css"

const App = () => {

  const auth = (name) => {
    var cookies = document.cookie.split(";");

    for (var i = 0; i < cookies.length; i++) {
      var cookie = cookies[i].trim();

      if (cookie.startsWith(name + "=")) {
        return cookie.substring(name.length + 1);
      }
  }
  return null;
  }
  return (
    <>
      {auth("token") == null ? <Login/> : <Todo/>}
    </>
  )
}

export default App
