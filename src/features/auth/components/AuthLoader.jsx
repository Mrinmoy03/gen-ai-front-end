import React from "react";
import AuthBackground from "./AuthBackground";

/**
 * AuthLoader — A premium themed loading screen for auth actions.
 * Props:
 *   title    {string} – Main heading (e.g. "Creating Account...")
 *   subtitle {string} – Supporting text
 */
const AuthLoader = ({ title = "Loading...", subtitle = "Please wait" }) => {
    return (
        <div className="auth-page-wrapper">
            <AuthBackground />
            <div className="auth-card auth-loader-card">
                {/* Orbital ring animation */}
                <div className="auth-loader-orbit-wrapper">
                    {/* Outer rotating ring */}
                    <div className="auth-loader-ring auth-loader-ring--outer">
                        <span className="auth-loader-ring-dot" />
                    </div>

                    {/* Middle rotating ring (reverse) */}
                    <div className="auth-loader-ring auth-loader-ring--middle">
                        <span className="auth-loader-ring-dot auth-loader-ring-dot--small" />
                    </div>

                    {/* Pulsing core */}
                    <div className="auth-loader-core">
                        <div className="auth-loader-core-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                <path d="M2 17l10 5 10-5" />
                                <path d="M2 12l10 5 10-5" />
                            </svg>
                        </div>
                        <div className="auth-loader-core-pulse" />
                    </div>
                </div>

                {/* Text content */}
                <h1 className="auth-title auth-loader-title">{title}</h1>
                <p className="auth-subtitle auth-loader-subtitle">{subtitle}</p>

                {/* Animated progress dots */}
                <div className="auth-loader-dots">
                    <span className="auth-loader-dot" />
                    <span className="auth-loader-dot" />
                    <span className="auth-loader-dot" />
                </div>
            </div>
        </div>
    );
};

export default AuthLoader;
