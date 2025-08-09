
import React, { useState, useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';
import { FaArrowLeft } from 'react-icons/fa';
import Lottie from 'lottie-react';
import sportbitVideo from '../assets/sportbit_dot_black.json';

const ROLE_OPTIONS = [
  { key: 'player',   label: 'Player',   api: '/player/login',   redirect: '/NmdDashboard' },
  { key: 'club',     label: 'Club',     api: '/club/login',     redirect: '/clubDashboard' },
  { key: 'manager',  label: 'Manager',  api: '/manager/login',  redirect: '/ManagerDash'  },
  // { key: 'admin',    label: 'Admin',    api: '/admin/login',    redirect: '/AdminDashboard' }
];

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);      // if you need it later
  const [role, setRole]       = useState('player');
  const [email, setEmail]     = useState('');
  const [password, setPass]   = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    const current = ROLE_OPTIONS.find(r => r.key === role);
    setLoading(true);
    try {
      const { data } = await axios.post(
        `http://localhost:5000${current.api}`,
        { email, password }
      );
      alert(data.message);
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', role);

      if ((role === 'club' || role === 'manager') && data.club_id) {
        localStorage.setItem('club_id', data.club_id); 
        localStorage.setItem('club_name', data.club_name ||data.name || '');    
      }
      if (role === 'manager' && data.manager_name) {
        localStorage.setItem('manager_name', data.manager_name);
      }


      if (data.username) localStorage.setItem('username', data.username);

      // populate context (optional)
      // setUser({ username: data.username, userId: data.userId });

      navigate(current.redirect);
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-popup neumorphic">
        <FaArrowLeft className="back-icon" onClick={() => navigate('/')} />

        <div className="logo">
          <div style={{ width: 70, height: 40 }}>
            <Lottie animationData={sportbitVideo} loop />
          </div>
        </div>

        <h2 className="gradient-text">Login</h2>

        <form className="login-form" onSubmit={handleSubmit}>
          {/* Role selector */}
          <select
            className="input-field role-dropdown"
            value={role}
            onChange={e => setRole(e.target.value)}
          >
            {ROLE_OPTIONS.map(o => (
              <option key={o.key} value={o.key}>{o.label}</option>
            ))}
          </select>
          

          <input
            className="input-field"
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />





          <input
            className="input-field"
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPass(e.target.value)}
            required
          />

          <button
            type="submit"
            className="neumorphic-btn-login"
            disabled={loading}
          >
            {loading ? 'Please wait…' : `Login as ${ROLE_OPTIONS.find(r => r.key === role).label}`}
          </button>
        </form>

        <p className="signup-text">
          <span className="signup-link" onClick={() => navigate('/forgot-password')}>
            Forgot Password?
          </span>
        </p>

        {/* <p className="signup-text">
          Don&apos;t have an account?{' '}
          <span
            className="signup-link"
            onClick={() => navigate(`/signup/${role}`)}
          >
            Signup
          </span>
        </p> */}

{role !== 'admin' && (
  <p className="signup-text">
    Don&apos;t have an account?{' '}
    <span
      className="signup-link"
      onClick={() => navigate(`/signup/${role}`)}
    >
      Signup
    </span>
  </p>
)}



      </div>
    </div>
  );
}
