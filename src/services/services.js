const API = "http://localhost:3000";


const getCookie = (name) => {
    var cookies = document.cookie.split(";");

    for (var i = 0; i < cookies.length; i++) {
      var cookie = cookies[i].trim();

      if (cookie.startsWith(name + "=")) {
        return cookie.substring(name.length + 1);
      }
    }
  return null;
}

const authHeaders = {
    "Content-Type": "application/json",
    "Authorization": "Bearer " + getCookie("token")
};


const saveAuth = (data) => {
    document.cookie = `token=${data.token}; path=/`;
    document.cookie = `username=${data.username}; path=/`;
    localStorage.setItem("token", data.token);
    localStorage.setItem("username", data.username);
}

const loginOrRegister = async (username, password, loginOrRegister) => {
    try {
    const res = await fetch(`${API}/${loginOrRegister}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.error);

    saveAuth(data);
    console.log(data);
  } catch (err) {
    throw new Error(err);
  }
}

async function getAll() {
  try {
    var response = await fetch(API + "/todos", {
      headers: authHeaders
    });
    if (response.status === 401) {
      document.cookie = "token=; path=/; max-age=0";
      document.cookie = "username=; path=/; max-age=0";
      return;
    }

    var todos = await response.json();
    return todos;

  } catch (err) {
    console.error("Failed to load todos", err);
  }
}

const newTodo = async (title) => {
  if (!title) return;

  try {
    var response = await fetch(API + "/todos", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({ title: title })
    });

    if (!response.ok) throw new Error("Failed to create todo");

  } catch (err) {
    console.error(err);
  }
}

const handleDelete = async (id) => {
        try {
            await fetch(API + "/todos/" + id, {
            method: "DELETE",
            headers: authHeaders
            });

    } catch (err) {
        console.error(err);
    }
}

const finishEditing = async (id, newTitle) => {
  newTitle = newTitle.trim();
  if (!newTitle) {
    // If empty, do not update
    return false;
  }

  try {
    await fetch(API + "/todos/" + id, {
      method: "PUT",
      headers: authHeaders,
      body: JSON.stringify({ title: newTitle })
    });


  } catch (err) {
    console.error("Failed to update todo", err);
  }
  return true;
}

const toggleTodo = async (id, completed) => {
  try {
    await fetch(API + "/todos/" + id, {
      method: "PUT",
      headers: authHeaders,
      body: JSON.stringify({ completed: completed })
    });
    
  } catch (err) {
    console.error(err);
  }
}

const logout = async () => {
  try {
        await fetch(API + "/logout", {
            method: "POST",
            headers: authHeaders
        });
        document.cookie = "token=; path=/; max-age=0";
        document.cookie = "username=; path=/; max-age=0";

    }
    catch (err) {
        console.error(err);
    }
}



export default { getCookie, loginOrRegister, newTodo, getAll, handleDelete, finishEditing, toggleTodo, logout }