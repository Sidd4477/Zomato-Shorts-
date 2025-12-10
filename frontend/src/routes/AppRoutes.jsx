import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserRegister from "../pages/UserRegister";
import UserLogin from "../pages/UserLogin";
import PartnerRegister from "../pages/PartnerRegister";
import PartnerLogin from "../pages/PartnerLogin";
import Home from "../pages/general/Home";
import CreateFood from "../pages/food-partner/CreateFood";
import Profile from '../pages/food-partner/Profile';
const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/food-partner/register" element={<PartnerRegister />} />
        <Route path="/food-partner/login" element={<PartnerLogin />} />
        <Route path="/" element={<Home />} /> 
        <Route path="/createfood" element={<CreateFood />} />
        <Route path="/foodpartner/:id" element={<Profile />} />
        {/* accept both hyphenated and non-hyphenated profile routes */}
        <Route path="/food-partner/:id" element={<Profile />} />

      </Routes>
    </Router>
  );
}
export default AppRoutes;