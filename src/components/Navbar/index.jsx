import React, { useState } from "react";
import { ShoppingCart, User, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../hooks/useCart";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // const [cartCount, setCartCount] = useState(3);
  const {cartItems} = useCart()
  const navigate = useNavigate();

  const handleUserClick = () => {
    console.log("clicked");
    
    navigate("/profile")
  }

  const handleLogoClick =() => {
    navigate("/")
  } 

  const handleCartClick = () => {
    navigate("/cart")
  }

  return (
    <nav className="bg-white fixed w-full z-50 top-0 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Left */}
          <a href="/" className="flex items-center space-x-2 flex-shrink-0">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxrCZ5tD-5QyA5c_vs32EqehGvvGKknewSXw&s"
              className="h-8 w-8 object-contain"
              alt="Clothing brand logo"
            />
            <span className="text-xl font-bold text-gray-900 hidden sm:block" onClick={handleLogoClick}>
              StyleHub
            </span>
          </a>

          {/* Center Navigation - Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              onClick={() => navigate("/")}
              className="text-gray-900 font-medium hover:text-blue-600 transition-colors cursor-pointer"
            >
              Home
            </a>
            <a
              onClick={() => navigate("/allProducts")}
              className="text-gray-600 font-medium hover:text-blue-600 transition-colors cursor-pointer"
            >
              Shop
            </a>
            <a
              href="#"
              className="text-gray-600 font-medium hover:text-blue-600 transition-colors cursor-pointer"
            >
              New Arrivals
            </a>
            <a
              onClick={() => navigate("/collections")}
              className="text-gray-600 font-medium hover:text-blue-600 transition-colors cursor-pointer"
            >
              Collections
            </a>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            {/* Shopping Cart */}
            <button onClick={handleCartClick} className="relative p-2 cursor-pointer hover:bg-gray-100 rounded-full transition-colors">
              <ShoppingCart className="h-6 w-6 text-gray-700" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </button>

            {/* User Profile */}
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block">
              <User className="h-6 w-6 text-gray-700" onClick={handleUserClick} />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-gray-700" />
              ) : (
                <Menu className="h-6 w-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a
                href="#"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 bg-gray-50"
              >
                Home
              </a>
              <a
                href="#"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              >
                Shop
              </a>
              <a
                href="#"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              >
                New Arrivals
              </a>
              <a
                href="#"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              >
                Collections
              </a>
              <a
                href="#"
                className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 sm:hidden"
              >
                <User className="h-5 w-5 mr-2" />
                Profile
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
