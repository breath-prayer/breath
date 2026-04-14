import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Login from "./components/Login";
import Home from "./pages/Home";

export default function App() {
  const { user } = useContext(AuthContext);

  return user ? <Home /> : <Login />;
}