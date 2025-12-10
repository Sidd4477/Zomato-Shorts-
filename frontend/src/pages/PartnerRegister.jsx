import React from "react";
import "../styles/auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PartnerRegister = () => {
    const navigate = useNavigate();
    const handleSunmit = async(e) => {
        e.preventDefault();
        const firstName = e.target.first.value;
        const lastName = e.target.last.value;
        const email = e.target.email.value; 
        const password = e.target.password.value;
        const res= await axios.post("http://localhost:3000/api/auth/foodpartner/register", {
            name: `${firstName} ${lastName}`,
            email,
            password,
            },{
                withCredentials: true,
            }
        );
        console.log("register response:", res.data);
        navigate("/createFood"); 
    }
  return (
    <div className="auth-page">
      <div className="auth-card">
        <header className="auth-header">
          <h1 className="brand">Zomato Partner</h1>
          <p className="subtitle">Join as a food partner</p>
          <div className="register-switch">
            <span className="muted">Register as:</span>
            <a className="switch-item" href="/user/register">Normal</a>
            <span className="switch-sep">|</span>
            <span className="switch-item active">Food partner</span>
          </div>
        </header>

        <form className="auth-form" onSubmit={handleSunmit}>
          <div className="form-row two-cols">
            <div className="col">
              <label htmlFor="first">First name</label>
              <input id="first" name="first" className="input" placeholder="First name" />
            </div>
            <div className="col">
              <label htmlFor="last">Last name</label>
              <input id="last" name="last" className="input" placeholder="Last name" />
            </div>
          </div>

          <div className="form-row">
            <label htmlFor="email">Business email</label>
            <input id="email" name="email" type="email" className="input" placeholder="business@example.com" />
          </div>

          <div className="form-row">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" className="input" placeholder="Choose a password" />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn primary full">Create partner account</button>
          </div>

          <div className="auth-note">
            <small>Already have an account? <a href="/food-partner/login">Sign in</a></small>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PartnerRegister;
