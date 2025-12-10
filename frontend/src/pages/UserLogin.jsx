import React from "react";
import "../styles/auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserLogin = () => {
    const navigate = useNavigate(); 
    const handleSunmit = (e) => {
        e.preventDefault();

        const email = e.target.email.value;
        const password = e.target.password.value;
        const res= axios.post("http://localhost:3000/api/auth/user/login", {
            email,
            password,
            },{
                withCredentials: true,  
            }
        );
        console.log("login response:", res.data);
        navigate("/");

    };
  return (
    <div className="auth-page">
      <div className="auth-card">
        <header className="auth-header">
          <h1 className="brand">Zomato</h1>
          <p className="subtitle">Welcome back — good to see you</p>
          <div className="register-switch">
            <span className="muted">Register as:</span>
            <span className="switch-item active">Normal</span>
            <span className="switch-sep">|</span>
            <a className="switch-item" href="/food-partner/register">Food partner</a>
          </div>
        </header>

        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-row">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" className="input" placeholder="you@example.com" />
          </div>

          <div className="form-row">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" className="input" placeholder="Enter password" />
          </div>

          <div className="form-actions">
            <button className="btn primary">Sign in</button>
          </div>

          <div className="auth-note">
            <small>Don't have an account? <a href="/user/register">Register</a></small>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserLogin;
