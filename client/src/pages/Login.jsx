import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { useAuthContext } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuthContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex flex-col items-center justify-center min-h-screen w-full'>
      <div className='p-8 rounded-lg shadow-lg bg-white w-full max-w-md'>
        <h1 className='text-center font-bold' style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Login</h1>
        <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
          <div>
            <label className='text-sm font-bold'>Email</label>
            <input
              type='email'
              placeholder='Enter email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className='text-sm font-bold'>Password</label>
            <input
              type='password'
              placeholder='Enter password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p style={{ color: 'red', fontSize: '0.8rem' }}>{error}</p>}
          <Link to='/register' className='text-sm text-secondary' style={{ textDecoration: 'none' }}>
            {"Don't"} have an account? Register
          </Link>
          <button type='submit' disabled={loading}>
            {loading ? "Loading..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
