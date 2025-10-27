import { useRef, useState, useEffect } from 'react';
import useAuth from '../hooks/useAuth';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import jwtDecode from "jwt-decode"; 
import axios from '../api/axios';
import '../index.css';

const LOGIN_URL = '/Auth/login';

const Login = () => {
  const { login } = useAuth(); 
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const userRef = useRef();
  const errRef = useRef();

  const [user, setUser] = useState('');
  const [pwd, setPwd] = useState('');
  const [errMsg, setErrMsg] = useState('');

  useEffect(() => { userRef.current.focus(); }, []);
  useEffect(() => { setErrMsg(''); }, [user, pwd]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        LOGIN_URL,
        { identifier: user, password: pwd },
        { headers: { 'Content-Type': 'application/json' } }
      );

      const token = response?.data?.token;
      const decoded = jwtDecode(token);
      const roleClaimKey = "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";
      const emailClaimKey = "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress";
      const nameClaimKey = "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name";

      const roles = decoded[roleClaimKey]
        ? Array.isArray(decoded[roleClaimKey])
          ? decoded[roleClaimKey]
          : [decoded[roleClaimKey]]
        : [];

      const email = decoded[emailClaimKey] || user;
      const name = decoded[nameClaimKey] || email;

      login({ user: { email, name }, roles, accessToken: token });

      setUser('');
      setPwd('');
      navigate('/home', { replace: true });
    } catch (err) {
      if (!err?.response) setErrMsg('No Server Response');
      else if (err.response?.status === 400) setErrMsg('Missing Username or Password');
      else if (err.response?.status === 401) setErrMsg('Unauthorized');
      else setErrMsg('Login Failed');
      errRef.current.focus();
    }
  };

  return (
    <div className="login-container">
      {/* Left Section */}
      <div className="login-left">
        <div className="hospital-bg-symbol plus"></div>
        <div className="hospital-bg-symbol heart"></div>
        <div className="hospital-bg-symbol pill"></div>
        <div className="hospital-bg-symbol stethoscope"></div>

        <div className="login-left-content">
          <h1>Hello <span>MediPortal 🏥</span></h1>
          <p>
            Manage patient records, staff, and appointments with ease.<br />
            Streamline your hospital’s workflow today!
          </p>
          <p className="footer">© 2025 MediPortal. All rights reserved.</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="login-right">
        <div className="login-form-card">
          <h2>Welcome Back!</h2>
          <p className="sub-text">Please sign in to continue</p>

          <p ref={errRef} className={errMsg ? "errmsg" : "offscreen"} aria-live="assertive">
            {errMsg}
          </p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              id="username"
              placeholder="Email or Username"
              ref={userRef}
              autoComplete="off"
              onChange={(e) => setUser(e.target.value)}
              value={user}
              required
            />
            <input
              type="password"
              id="password"
              placeholder="Password"
              onChange={(e) => setPwd(e.target.value)}
              value={pwd}
              required
            />
            <button type="submit">Login</button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default Login;
