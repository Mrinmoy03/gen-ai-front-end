import React from "react";

const AuthBackground = () => {
    return (
        <div className="auth-background-container">
            {/* Stars, Moon, and Waves inside SVG */}
            <svg 
                className="auth-svg-bg" 
                viewBox="0 0 1440 900" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg" 
                preserveAspectRatio="xMidYMid slice"
            >
                <defs>
                    {/* Background Radial Gradient for Cosmic depth */}
                    <radialGradient id="bgGrad" cx="30%" cy="30%" r="80%" fx="30%" fy="30%">
                        <stop offset="0%" stopColor="#161224" />
                        <stop offset="50%" stopColor="#0d0915" />
                        <stop offset="100%" stopColor="#050308" />
                    </radialGradient>

                    {/* Moon/Planet Gradients */}
                    <linearGradient id="moonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#db2777" />
                        <stop offset="40%" stopColor="#9d174d" />
                        <stop offset="100%" stopColor="#1e1b4b" />
                    </linearGradient>
                    
                    <filter id="moonGlow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="blur1" />
                        <feGaussianBlur in="SourceGraphic" stdDeviation="40" result="blur2" />
                        <feMerge>
                            <feMergeNode in="blur2" />
                            <feMergeNode in="blur1" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    {/* Glowing Wave Ribbon Gradients */}
                    <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#db2777" stopOpacity="0.8" />
                        <stop offset="40%" stopColor="#9d174d" stopOpacity="0.6" />
                        <stop offset="80%" stopColor="#4f46e5" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                    </linearGradient>

                    {/* Mountain Gradient 1 (Front, darker) */}
                    <linearGradient id="mountGradFront" x1="50%" y1="0%" x2="50%" y2="100%">
                        <stop offset="0%" stopColor="#120e20" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#050308" stopOpacity="1" />
                    </linearGradient>

                    {/* Mountain Gradient 2 (Back, lighter/more violet) */}
                    <linearGradient id="mountGradBack" x1="50%" y1="0%" x2="50%" y2="100%">
                        <stop offset="0%" stopColor="#1e1435" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#080512" stopOpacity="1" />
                    </linearGradient>
                </defs>

                {/* Base Background Rect */}
                <rect width="1440" height="900" fill="url(#bgGrad)" />

                {/* Stars Background */}
                <g opacity="0.6">
                    <circle cx="100" cy="150" r="1.5" fill="#fff" opacity="0.8" />
                    <circle cx="250" cy="80" r="1" fill="#fff" opacity="0.5" />
                    <circle cx="350" cy="220" r="2" fill="#fff" opacity="0.9" />
                    <circle cx="500" cy="120" r="1.2" fill="#fff" opacity="0.4" />
                    <circle cx="680" cy="280" r="1.5" fill="#fff" opacity="0.7" />
                    <circle cx="800" cy="100" r="2" fill="#fff" opacity="0.6" />
                    <circle cx="950" cy="180" r="1" fill="#fff" opacity="0.5" />
                    <circle cx="1100" cy="90" r="1.5" fill="#fff" opacity="0.8" />
                    <circle cx="1250" cy="250" r="2" fill="#fff" opacity="0.9" />
                    <circle cx="1380" cy="140" r="1.2" fill="#fff" opacity="0.4" />
                    
                    {/* Pink stars */}
                    <circle cx="180" cy="280" r="1" fill="#db2777" opacity="0.6" />
                    <circle cx="420" cy="190" r="1.5" fill="#db2777" opacity="0.8" />
                    <circle cx="720" cy="220" r="1.2" fill="#db2777" opacity="0.5" />
                    <circle cx="1020" cy="130" r="1.5" fill="#db2777" opacity="0.7" />
                </g>

                {/* Moon / Celestial Body */}
                <circle cx="160" cy="240" r="70" fill="url(#moonGrad)" filter="url(#moonGlow)" />

                {/* Mountain Silhouette (Back Layer) */}
                <path 
                    d="M-50 950 L-50 680 C150 630 250 650 400 580 C550 510 750 620 950 570 C1150 520 1300 640 1500 590 L1500 950 Z" 
                    fill="url(#mountGradBack)" 
                />

                {/* Mountain Silhouette (Front Layer) */}
                <path 
                    d="M-50 950 L-50 740 C100 680 280 730 450 660 C620 590 850 710 1050 650 C1250 590 1350 700 1500 640 L1500 950 Z" 
                    fill="url(#mountGradFront)" 
                />

                {/* Glowing Ribbon Waves (Bezier Curves) */}
                <g style={{ mixBlendMode: "screen" }}>
                    <path 
                        d="M-50 520 C 250 450, 450 700, 850 580 C 1150 490, 1300 680, 1500 560" 
                        stroke="url(#waveGrad)" 
                        strokeWidth="3.5" 
                        fill="none" 
                        opacity="0.85" 
                    />
                    <path 
                        d="M-50 535 C 250 465, 450 715, 850 595 C 1150 505, 1300 695, 1500 575" 
                        stroke="url(#waveGrad)" 
                        strokeWidth="2.0" 
                        fill="none" 
                        opacity="0.65" 
                    />
                    <path 
                        d="M-50 550 C 250 480, 450 730, 850 610 C 1150 520, 1300 710, 1500 590" 
                        stroke="url(#waveGrad)" 
                        strokeWidth="1.0" 
                        fill="none" 
                        opacity="0.45" 
                    />
                    <path 
                        d="M-50 505 C 250 435, 450 685, 850 565 C 1150 475, 1300 665, 1500 545" 
                        stroke="url(#waveGrad)" 
                        strokeWidth="1.5" 
                        fill="none" 
                        opacity="0.55" 
                    />
                    <path 
                        d="M-50 490 C 250 420, 450 670, 850 550 C 1150 460, 1300 650, 1500 530" 
                        stroke="url(#waveGrad)" 
                        strokeWidth="0.75" 
                        fill="none" 
                        opacity="0.30" 
                    />
                </g>
            </svg>
        </div>
    );
};

export default AuthBackground;
