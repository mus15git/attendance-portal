import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const isLoggedIn = localStorage.getItem("token");

  return isLoggedIn ? <Dashboard /> : <Login />;
}

export default App;