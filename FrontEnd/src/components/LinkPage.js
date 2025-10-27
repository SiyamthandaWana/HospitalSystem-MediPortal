import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./LinkPage.css";

export default function LinkPage() {
  useEffect(() => {
    const handleParallax = (e) => {
      const shapes = document.querySelectorAll(".parallax");
      shapes.forEach((shape) => {
        const speed = shape.getAttribute("data-speed");
        const x = (window.innerWidth - e.pageX * speed) / 100;
        const y = (window.innerHeight - e.pageY * speed) / 100;
        shape.style.transform = `translate(${x}px, ${y}px)`;
      });
    };

    document.addEventListener("mousemove", handleParallax);
    return () => document.removeEventListener("mousemove", handleParallax);
  }, []);

  return (
    <div className="linkpage-container">
      {/* --- FULLPAGE BACKGROUND SHAPES --- */}
      <div className="shapes">
        <div className="circle blue parallax" data-speed="3"></div>
        <div className="circle purple parallax" data-speed="6"></div>
        <div className="triangle blue parallax" data-speed="2"></div>
        <div className="triangle purple parallax" data-speed="5"></div>

        <svg className="wave parallax" data-speed="1" viewBox="0 0 1440 320">
          <path
            fill="#60a5fa"
            fillOpacity="1"
            d="M0,256L60,266.7C120,277,240,299,360,293.3C480,288,600,256,720,224C840,192,960,160,1080,176C1200,192,1320,256,1380,288L1440,320L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
          ></path>
        </svg>
      </div>

      {/* --- MAIN CARD CONTENT --- */}
      <div className="linkpage-card">
        <h1>🏥 MediPortal</h1>

        <div className="section">
          <h2>Public</h2>
          <Link to="/login" className="btn">
            Login
          </Link>
        </div>

    {/*<div className="section">
          <h2>Private</h2>
          <Link to="/home" className="btn">
            Home
          </Link>
          <Link to="/admin" className="btn">
            Admin Page
          </Link>
        </div>*/}
      </div>
    </div>
  );
}
