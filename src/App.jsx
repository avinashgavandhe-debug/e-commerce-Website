import { useState } from "react";

import { useAuth } from "./hooks/useAuth";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import Register from "./components/Register";
import Login from "./components/Login";
import Profile from "./components/profile";
import "react-toastify/dist/ReactToastify.css";
import AllProducts from "./components/AllProducts";

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={isAuthenticated ? <LandingPage /> : <Login />}
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/allProducts" element={<AllProducts/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
