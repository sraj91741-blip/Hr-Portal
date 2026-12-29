
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';


function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      email.trim() === 'admin@gmail.com' &&
      password === 'admin123'
    ) {
      localStorage.setItem('hrLogin', 'true');
      localStorage.setItem('hrUsername', 'Admin');

      navigate('/dashboard', { replace: true });
    } else {
      alert('Invalid Email or Password!');
    }
  };

  return (
    <>
      <section className="login-section">
        <div className="login-card">

          <div className="text-center mb-4">
            <i className="bi bi-people-fill login-icon"></i>
            <h2>HR Portal Login</h2>
            <p>Welcome Back! Login to your account</p>
          </div>

          <form onSubmit={handleLogin}>

            <label>Email Address</label>
            <input
              type="email"
              className="form-control mb-3"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              className="form-control mb-4"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />

            <button
              type="submit"
              className="btn btn-primary w-100"
            >
              Login <i className="bi bi-arrow-right"></i>
            </button>

          </form>

          <div className="text-center mt-3">
            <Link to="/" className="text-decoration-none">
              Back to Home
            </Link>
          </div>

        </div>
      </section>

     
    </>
  );
}

export default Login;
