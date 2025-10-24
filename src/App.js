import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./Pages/Home";
import MapPage from "./Pages/MapPage.js";
import Compare from "./Pages/Compare";
import Login from "./Pages/Login";
import Signup from "./Pages/SignUp";
import Logout from "./Pages/Logout";
import ProfilePage from "./Pages/Profile";

function App() {
  return ( 
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/app" element={<MapPage />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </> 
  );
}

export default App;
