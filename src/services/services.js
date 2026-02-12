const API = "http://localhost:3000";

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



export default { loginOrRegister }