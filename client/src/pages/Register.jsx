import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { useAuthContext } from "../context/AuthContext";

const Register = () => {
  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuthContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/register", inputs);
      login(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex flex-col items-center justify-center min-h-screen w-full'>
      <div className='p-8 rounded-lg shadow-lg bg-white w-full max-w-md'>
        <h1 className='text-center font-bold' style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Register</h1>
        <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
          <div>
            <label className='text-sm font-bold'>Username</label>
            <input
              type='text'
              placeholder='Enter username'
              value={inputs.username}
              onChange={(e) => setInputs({ ...inputs, username: e.target.value })}
              required
            />
          </div>
          <div>
            <label className='text-sm font-bold'>Email</label>
            <input
              type='email'
              placeholder='Enter email'
              value={inputs.email}
              onChange={(e) => setInputs({ ...inputs, email: e.target.value })}
              required
            />
          </div>
          <div>
            <label className='text-sm font-bold'>Password</label>
            <input
              type='password'
              placeholder='Enter password'
              value={inputs.password}
              onChange={(e) => setInputs({ ...inputs, password: e.target.value })}
              required
            />
          </div>
          {error && <p style={{ color: 'red', fontSize: '0.8rem' }}>{error}</p>}
          <Link to='/login' className='text-sm text-secondary' style={{ textDecoration: 'none' }}>
            Already have an account? Login
          </Link>
          <button type='submit' disabled={loading}>
            {loading ? "Loading..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
