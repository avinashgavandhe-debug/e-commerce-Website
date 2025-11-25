import { useState } from "react";

import { useAuth } from "./hooks/useAuth";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import Register from "./components/Register";
import Login from "./components/Login";
import Profile from "./components/profile";
import "react-toastify/dist/ReactToastify.css";
import AllProducts from "./components/AllProducts";
import Collection from "./components/Collections";
import ShoppingCartComponent from "./components/ShoppingCart";
import ProductDetails from "./components/ProductDetails";


function App() {
  const { isAuthenticated } = useAuth();

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/allProducts" element={<AllProducts />} />
          <Route path="/collections" element={<Collection />} />
          <Route path="/cart" element={<ShoppingCartComponent />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
