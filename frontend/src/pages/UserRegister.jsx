import React from "react";
import "../styles/auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserRegister = () => {
  const navigate = useNavigate();   // ✅ Missing hook added

  const handleSubmit = async (e) => {
    e.preventDefault();
    const firstName = e.target.first.value;
    const lastName = e.target.last.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const res = await axios.post("http://localhost:3000/api/auth/user/register", {
        fullName: `${firstName} ${lastName}`,
        email,
        password,
      },{
        withCredentials: true,
      });

      console.log("register response:", res.data);

      navigate("/");   // 🔥 Now this will work!
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <header className="auth-header">
          <h1 className="brand">Zomato</h1>
          <p className="subtitle">Create your account — for food lovers</p>
          <div className="register-switch">
            <span className="muted">Register as:</span>
            <span className="switch-item active">Normal</span>
            <span className="switch-sep">|</span>
            <a className="switch-item" href="/food-partner/register">Food partner</a>
          </div>
        </header>

        <form className="auth-form" onSubmit={handleSubmit}>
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
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" className="input" placeholder="you@example.com" />
          </div>

          <div className="form-row">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" className="input" placeholder="Enter password" />
          </div>

          <div className="form-actions">
            <button className="btn primary full">Sign up</button>
          </div>

          <div className="auth-note">
            <small>Already have an account? <a href="/user/login">Sign in</a></small>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserRegister;
