import React from "react";
import "../styles/auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PartnerLogin = () => {
    const navigate = useNavigate(); 
    const handleSunmit =async (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        const res= await axios.post("http://localhost:3000/api/auth/foodpartner/login", {             
            email,
            password,
            },{
                withCredentials: true,
            }
        );
        console.log("login response:", res.data);
        navigate("/createfood"); 
    }
  return (
    <div className="auth-page">
      <div className="auth-card">
        <header className="auth-header">
          <h1 className="brand">Zomato Partner</h1>
          <p className="subtitle">Sign in to manage orders</p>
          <div className="register-switch">
            <span className="muted">Register as:</span>
            <a className="switch-item" href="/user/register">Normal</a>
            <span className="switch-sep">|</span>
            <span className="switch-item active">Food partner</span>
          </div>
        </header>

        <form className="auth-form" onSubmit={handleSunmit}>
          <div className="form-row">
            <label htmlFor="email">Business email</label>
            <input id="email" name="email" type="email" className="input" placeholder="business@example.com" />
          </div>

          <div className="form-row">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" className="input" placeholder="Enter password" />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn primary">Sign in</button>
          </div>

          <div className="auth-note">
            <small>Don't have an account? <a href="/food-partner/register">Register</a></small>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PartnerLogin;
