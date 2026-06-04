//TOKEN HANDDLER
function getToken() {
  return localStorage.getItem("token");
}

function saveToken(token) {
  localStorage.setItem("token", token);
}

function removeToken() {
  localStorage.removeItem("token");
}

//REGISTER
async function register(firstname, name, email, password) {
  try {
    const url = "http://localhost:5000/auth/register";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ firstname, name, email, password }),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Registration failed");
    }
    return data;
  } catch (error) {
    console.error("Register error:", error);
    throw error;
  }
}

//LOGIN

async function login(email, password) {
  try {
    const url = "http://localhost:5000/auth/login";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Login failed");
    }
    if (data.token) {
      saveToken(data.token);
    }
    return data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}

//LOGOUT
function logout() {
  removeToken();
  window.location.href = "index.html";
}
//UPDATE PASSWORD

async function updatePassword(email) {
  try {
    const url = `http://localhost:5000/users/${email}`;

    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Operation failed");
    }
    return data.todo;
  } catch (error) {
    console.error("Update password user error:", error);
    throw error;
  }
}
//GET USER PROFILE
async function getUserProfile() {
  try {
    const token = getToken();
    if (!token) throw new Error("No token found. Please login.");

    const userId = decodeJWT(token).user_id;
    const url = `http://localhost:5000/users/${userId}`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to get user ");
    }
    return data.user;
  } catch (error) {
    console.error("Get user profile error:", error);
    throw error;
  }
}

function decodeJWT(token) {
  return JSON.parse(atob(token.split(".")[1]));
}
//TODOS

async function getTodos() {
  try {
    const url = "http://localhost:5000/todos/";
    const token = getToken();
    if (!token) {
      throw new Error("No token found. Connect you.");
    }
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Operation failed");
    }
    return data.todos || data;
  } catch (error) {
    console.error("Get error:", error);
    throw error;
  }
}

//CREATE TODO
async function createTodo(
  title,
  discription = "",
  status = "not started",
  due_time = null,
  priority = "medium"
) {
  try {
    const url = "http://localhost:5000/todos/";
    const token = getToken();
    if (!token) {
      throw new Error("No token found. Connect you.");
    }
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, discription, status, due_time, priority }),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Operation failed");
    }
    return data.todo;
  } catch (error) {
    console.error("Created todo error:", error);
    throw error;
  }
}

//UPDATE TODO

async function updateTodo(todoId, updates) {
  try {
    const url = `http://localhost:5000/todos/${todoId}`;
    const token = getToken();
    if (!token) {
      throw new Error("No token found. Connect you.");
    }

    const response = await fetch(url, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updates),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Operation failed");
    }
    return data.todo;
  } catch (error) {
    console.error("Update status todo error:", error);
    throw error;
  }
}

//DELETE TODO

async function deleteTodo(todoId) {
  try {
    const url = `http://localhost:5000/todos/${todoId}`;
    const token = getToken();
    if (!token) {
      throw new Error("No token found. Connect you.");
    }

    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Operation failed");
    }
    return data.todo;
  } catch (error) {
    console.error("Delete todo error:", error);
    throw error;
  }
}

//DELETE ALL COMPLETED TODOS
async function deleteAllTodo(todoId) {
  try {
    const url = `http://localhost:5000/todos/completed`;
    const token = getToken();
    if (!token) {
      throw new Error("No token found. Connect you.");
    }

    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Operation failed");
    }
    return data.todo;
  } catch (error) {
    console.error("Delete completed todo error:", error);
    throw error;
  }
}

//TEST USER CONNECTED

function isLogin() {
  return Boolean(getToken());
}
