import React, { useEffect, useState } from "react";
import {
  User,
  ShoppingBag,
  Heart,
  Settings,
  LogOut,
  MapPin,
  CreditCard,
  Bell,
  ChevronRight,
} from "lucide-react";
import Navbar from "../Navbar";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function ProfileComponent() {
  const [activeTab, setActiveTab] = useState("overview");
  const { logout, isAuthenticated , user} = useAuth();
  const navigate = useNavigate();

  console.log("user", user);
  

  // const user = {
  //   name: "Sarah Johnson",
  //   email: "sarah.johnson@email.com",
  //   memberSince: "January 2024",
  //   totalOrders: 12,
  //   totalSpent: "$1,247.50",
  //   avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  // };

  const recentOrders = [
    {
      id: "#ORD-2024-001",
      date: "Nov 15, 2024",
      total: "$89.99",
      status: "Delivered",
    },
    {
      id: "#ORD-2024-002",
      date: "Nov 10, 2024",
      total: "$129.50",
      status: "In Transit",
    },
    {
      id: "#ORD-2024-003",
      date: "Nov 5, 2024",
      total: "$64.99",
      status: "Delivered",
    },
  ];

  const savedAddresses = [
    {
      id: 1,
      type: "Home",
      address: "123 Main Street, Apt 4B",
      city: "New York, NY 10001",
    },
    {
      id: 2,
      type: "Work",
      address: "456 Business Ave, Suite 200",
      city: "New York, NY 10002",
    },
  ];

  const handleLogout = () => {
    console.log("Logged out");
    navigate("/login")

    logout();
  };

  useEffect(() => {

  },[isAuthenticated])

  return (
    <>
      {isAuthenticated ? (
        <>
          <Navbar />
          <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 pt-24">
            <div className="max-w-7xl mx-auto">
              {/* Profile Header */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
                  <img
                    src={user.avatar}
                    alt="Profile"
                    className="h-24 w-24 rounded-full bg-gray-200"
                  />
                  <div className="flex-1 text-center sm:text-left">
                    <h1 className="text-2xl font-bold text-gray-900">
                      {user.name}
                    </h1>
                    <p className="text-gray-600">{user.email}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Member since {user.memberSince}
                    </p>

                    <div className="flex flex-wrap justify-center sm:justify-start gap-4 mt-4">
                      <div className="bg-blue-50 px-4 py-2 rounded-lg">
                        <p className="text-sm text-gray-600">Total Orders</p>
                        <p className="text-xl font-bold text-blue-600">
                          {user.totalOrders}
                        </p>
                      </div>
                      <div className="bg-green-50 px-4 py-2 rounded-lg">
                        <p className="text-sm text-gray-600">Total Spent</p>
                        <p className="text-xl font-bold text-green-600">
                          {user.totalSpent}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 font-medium transition-colors">
                    Edit Profile
                  </button>
                </div>
              </div>

              {/* Tabs Navigation */}
              <div className="bg-white rounded-lg shadow-md mb-6">
                <div className="border-b border-gray-200">
                  <nav className="flex space-x-8 px-6" aria-label="Tabs">
                    <button
                      onClick={() => setActiveTab("overview")}
                      className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                        activeTab === "overview"
                          ? "border-blue-600 text-blue-600"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      onClick={() => setActiveTab("orders")}
                      className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                        activeTab === "orders"
                          ? "border-blue-600 text-blue-600"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      Orders
                    </button>
                    <button
                      onClick={() => setActiveTab("addresses")}
                      className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                        activeTab === "addresses"
                          ? "border-blue-600 text-blue-600"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      Addresses
                    </button>
                  </nav>
                </div>

                {/* Tab Content */}
                <div className="p-6">
                  {/* Overview Tab */}
                  {activeTab === "overview" && (
                    <div className="space-y-6">
                      <h2 className="text-xl font-bold text-gray-900 mb-4">
                        Quick Actions
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all group">
                          <div className="bg-blue-100 p-3 rounded-lg group-hover:bg-blue-200 transition-colors">
                            <ShoppingBag className="h-6 w-6 text-blue-600" />
                          </div>
                          <div className="ml-4 text-left">
                            <h3 className="font-semibold text-gray-900">
                              My Orders
                            </h3>
                            <p className="text-sm text-gray-600">
                              Track and manage your orders
                            </p>
                          </div>
                          <ChevronRight className="ml-auto h-5 w-5 text-gray-400 group-hover:text-blue-600" />
                        </button>

                        <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-red-500 hover:bg-red-50 transition-all group">
                          <div className="bg-red-100 p-3 rounded-lg group-hover:bg-red-200 transition-colors">
                            <Heart className="h-6 w-6 text-red-600" />
                          </div>
                          <div className="ml-4 text-left">
                            <h3 className="font-semibold text-gray-900">
                              Wishlist
                            </h3>
                            <p className="text-sm text-gray-600">
                              View your saved items
                            </p>
                          </div>
                          <ChevronRight className="ml-auto h-5 w-5 text-gray-400 group-hover:text-red-600" />
                        </button>

                        <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all group">
                          <div className="bg-purple-100 p-3 rounded-lg group-hover:bg-purple-200 transition-colors">
                            <CreditCard className="h-6 w-6 text-purple-600" />
                          </div>
                          <div className="ml-4 text-left">
                            <h3 className="font-semibold text-gray-900">
                              Payment Methods
                            </h3>
                            <p className="text-sm text-gray-600">
                              Manage your cards
                            </p>
                          </div>
                          <ChevronRight className="ml-auto h-5 w-5 text-gray-400 group-hover:text-purple-600" />
                        </button>

                        <button className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all group">
                          <div className="bg-green-100 p-3 rounded-lg group-hover:bg-green-200 transition-colors">
                            <MapPin className="h-6 w-6 text-green-600" />
                          </div>
                          <div className="ml-4 text-left">
                            <h3 className="font-semibold text-gray-900">
                              Addresses
                            </h3>
                            <p className="text-sm text-gray-600">
                              Manage delivery addresses
                            </p>
                          </div>
                          <ChevronRight className="ml-auto h-5 w-5 text-gray-400 group-hover:text-green-600" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Orders Tab */}
                  {activeTab === "orders" && (
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 mb-4">
                        Recent Orders
                      </h2>
                      <div className="space-y-4">
                        {recentOrders.map((order) => (
                          <div
                            key={order.id}
                            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                              <div className="mb-2 sm:mb-0">
                                <p className="font-semibold text-gray-900">
                                  {order.id}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {order.date}
                                </p>
                              </div>
                              <div className="flex items-center space-x-4">
                                <span className="text-lg font-bold text-gray-900">
                                  {order.total}
                                </span>
                                <span
                                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    order.status === "Delivered"
                                      ? "bg-green-100 text-green-800"
                                      : "bg-blue-100 text-blue-800"
                                  }`}
                                >
                                  {order.status}
                                </span>
                                <button className="text-blue-600 hover:text-blue-800 font-medium">
                                  View Details
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Addresses Tab */}
                  {activeTab === "addresses" && (
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-gray-900">
                          Saved Addresses
                        </h2>
                        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                          Add New Address
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {savedAddresses.map((address) => (
                          <div
                            key={address.id}
                            className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition-colors"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                                {address.type}
                              </span>
                              <button className="text-gray-400 hover:text-gray-600">
                                <Settings className="h-5 w-5" />
                              </button>
                            </div>
                            <p className="text-gray-900 font-medium">
                              {address.address}
                            </p>
                            <p className="text-gray-600 text-sm mt-1">
                              {address.city}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Account Settings */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Account Settings
                </h2>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center">
                      <Bell className="h-5 w-5 text-gray-600 mr-3" />
                      <span className="text-gray-900">Notifications</span>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-400" />
                  </button>

                  <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center">
                      <Settings className="h-5 w-5 text-gray-600 mr-3" />
                      <span className="text-gray-900">Account Settings</span>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-400" />
                  </button>

                  <button className="w-full flex items-center justify-between p-3 hover:bg-red-50 rounded-lg transition-colors text-red-600">
                    <div onClick={handleLogout} className="flex items-center">
                      <LogOut className="h-5 w-5 mr-3" />
                      <span>Log Out</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <p>No user found</p>
      )}
    </>
  );
}
