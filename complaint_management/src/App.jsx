import { useState } from "react";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";
import Api from "./Api";

function App() {

  const [username, setUsername] =  useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(localStorage.getItem("role") ||"");
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const [isSignup, setIsSignup] = useState(false);

  const signup = async () => {

    // const res = await fetch("http://localhost:9876/signup", {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({ username, password })
    // });

    // const data = await res.json();

    const {ok, data} = await Api("/signup", "POST", { username, password }, null);

    if(ok)
    {
      alert("Sign up succesfull. Please login");
      setUsername("");
      setPassword("");

      setIsSignup(false);
    }
    else
    {
      alert(data.message || "Sign up failed");
    }

  };

  const login = async () => {

    // const res = await fetch("http://localhost:9876/login", {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({ username, password })
    // });

    // const data = await res.json();

    const {ok, data} = await Api("/login", "POST", { username, password }, null);

    if(ok)
    {
      setToken(data.token);
      setRole(data.role);

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
    }
    else
    {
      alert(data.message || "Login failed");
    }

  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    setToken("");
    setRole("");

    setUsername("");
    setPassword("");
  }

  return (
    <div style={{ padding: 20 }}>
      {!token? (
        <>

          <h3>{isSignup? "Signup": "Login" }</h3>

          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <br />

          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <br />

          {isSignup? (
            <>
              <button onClick={signup}>Signup</button>
              <p onClick={() => setIsSignup(false)} style={{ cursor: "pointer" }}>
                Already have an account? Login
              </p>
            </>
          ): (
            <> 
              <button onClick={login}>Login</button>
              <p onClick={() => setIsSignup(true)} style={{ cursor: "pointer" }}>
                New User? Sign up
              </p>
            </>
          )}

        </>
      ): (
        <>
          { role === "admin" ? (
              <>
                <AdminDashboard token = {token}/>
              </> ) : (
              <>
                <UserDashboard token = {token}/>
              </>
          )}
          <button onClick={logout}>Logout</button>
        </>
      )}
    </div>
  )
}

export default App
