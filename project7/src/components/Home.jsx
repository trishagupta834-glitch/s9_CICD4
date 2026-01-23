import { Link, useLocation } from "react-router-dom";
    import { useState, useEffect } from "react";
import "../components/home.css";

function Home() {
  const location = useLocation();
  useEffect(() => {
        alert(localStorage.getItem("msg"));      
    }, []);


  return (
    <>
      {/* Navbar */}
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">  Home</Link>
        <Link to="/about">  About</Link>
        <Link to="/contact">  Contact</Link>
      </div>

      {/* Home Content */}
      <div className="home-container">
        <h1>Welcome to Home Page </h1>
        <p className="subtitle">This page receives data from Master</p>

        <h2 className="home-message">
          Message from Master:
          <span> {location.state?.course || "No message yet"}</span>
        </h2>
      </div>
    </>
  );
}

export default Home;
