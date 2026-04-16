import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Chat from "./pages/Chat";
import { useAuthContext } from "./context/AuthContext";

function App() {
  const { authUser } = useAuthContext();
  return (
    <div className='flex items-center justify-center min-h-screen'>
      <Routes>
        <Route path='/' element={authUser ? <Chat /> : <Navigate to={"/login"} />} />
        <Route path='/login' element={authUser ? <Navigate to='/' /> : <Login />} />
        <Route path='/register' element={authUser ? <Navigate to='/' /> : <Register />} />
      </Routes>
    </div>
  );
}

export default App;
