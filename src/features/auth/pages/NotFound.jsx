import React from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import AuthBackground from "../components/AuthBackground";
import "../auth.form.scss";

const NotFound = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const targetPath = user ? "/" : "/login";

    return (
        <div className="notfound-container">
            <AuthBackground />

            <div className="notfound-content">
                {/* 404 SVG with floating astronaut in '0' */}
                <svg className="notfound-404-svg" viewBox="0 0 600 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="textGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#db2777" />
                            <stop offset="50%" stopColor="#a855f7" />
                            <stop offset="100%" stopColor="#6366f1" />
                        </linearGradient>
                    </defs>

                    {/* Left '4' */}
                    <text x="50" y="165" fontSize="180" fontWeight="900" fill="url(#textGrad)" fontFamily="system-ui, sans-serif">4</text>
                    
                    {/* Center '0' ring */}
                    <circle cx="300" cy="100" r="65" stroke="url(#textGrad)" strokeWidth="30" fill="none" />
                    
                    {/* Right '4' */}
                    <text x="420" y="165" fontSize="180" fontWeight="900" fill="url(#textGrad)" fontFamily="system-ui, sans-serif">4</text>

                    {/* Floating Astronaut inside '0' */}
                    <g transform="translate(292, 100)">
                        <g className="floating-astronaut">
                            {/* Air Connection Tube */}
                            <path d="M-20,-10 Q-35,-25 -15,-45 T10,-60" stroke="rgba(219, 39, 119, 0.4)" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
                            
                            {/* Suit Body */}
                            <rect x="-12" y="-8" width="24" height="24" rx="8" fill="#ffffff" />
                            
                            {/* Helmet */}
                            <circle cx="0" cy="-17" r="11" fill="#ffffff" />
                            
                            {/* Visor */}
                            <rect x="-7" y="-20" width="14" height="8" rx="4" fill="#0d0915" stroke="#a855f7" strokeWidth="1" />
                            <circle cx="-3" cy="-17" r="1.5" fill="#ffffff" opacity="0.8" />
                            
                            {/* Arms */}
                            <path d="M-12 -4 Q-20 -8 -16 -16" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
                            <path d="M12 -4 Q20 -8 16 -16" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
                            
                            {/* Legs */}
                            <path d="M-5 16 v10" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" fill="none" />
                            <path d="M5 16 v10" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" fill="none" />
                            
                            {/* Boots */}
                            <rect x="-8.5" y="23" width="6.5" height="4" rx="1.5" fill="#db2777" />
                            <rect x="2" y="23" width="6.5" height="4" rx="1.5" fill="#db2777" />
                            
                            {/* Chest Control Pack */}
                            <rect x="-5" y="-1" width="10" height="9" rx="1.5" fill="#f1f5f9" />
                            <rect x="-3" y="1.5" width="2" height="2" fill="#db2777" />
                            <rect x="1" y="1.5" width="2" height="2" fill="#6366f1" />
                        </g>
                    </g>
                </svg>

                <h2 className="notfound-title">Oops! Page Not Found</h2>
                
                <p className="notfound-subtitle">
                    The page you're looking for doesn't exist or has been moved.
                </p>

                {/* Back to Home / Login Button */}
                <Link to={targetPath} className="notfound-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                        <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                    Back to Home
                </Link>

                {/* Go Back Link */}
                <button onClick={() => navigate(targetPath)} className="notfound-link">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="19" y1="12" x2="5" y2="12" strokeWidth="2"></line>
                        <polyline points="12 19 5 12 12 5" strokeWidth="2"></polyline>
                    </svg>
                    Go Back
                </button>
            </div>
        </div>
    );
};

export default NotFound;
