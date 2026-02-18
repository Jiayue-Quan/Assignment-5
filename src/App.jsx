import { useState } from "react"
import Login from "./components/Login"
import Todo from "./components/Todo"
import "./styles.css"
import services from "./services/services.js"

const App = () => {


  return (
    <>
      {services.getCookie("token") == null ? <Login/> : <Todo/>}
    </>
  )
}

export default App
