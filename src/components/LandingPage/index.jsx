import React, { useEffect } from "react";
import Navbar from "../Navbar";
import { useAuth } from "../../hooks/useAuth";
import Login from "../Login";
import Home from "../Home";

const LandingPage = () => {

  // useEffect(() => {

  // }, [isAuthenticated])
  const { isAuthenticated } = useAuth();
  return (<>{isAuthenticated ? (
  <>
  <Navbar />
  <Home/>
  
   </> ): (<Login />)}</>)
};

export default LandingPage;
