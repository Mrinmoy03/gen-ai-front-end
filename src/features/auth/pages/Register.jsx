import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../hooks/useAuth";
import AuthBackground from "../components/AuthBackground";
import AuthLoader from "../components/AuthLoader";
import "../auth.form.scss";

// Password rule checks
const rules = [
    { id: "len",     label: "At least 8 characters",      test: (p) => p.length >= 8 },
    { id: "upper",   label: "One uppercase letter (A-Z)",  test: (p) => /[A-Z]/.test(p) },
    { id: "lower",   label: "One lowercase letter (a-z)",  test: (p) => /[a-z]/.test(p) },
    { id: "number",  label: "One number (0-9)",            test: (p) => /[0-9]/.test(p) },
    { id: "special", label: "One special character (!@#…)", test: (p) => /[^A-Za-z0-9]/.test(p) },
];

const EyeIcon = ({ open }) =>
    open ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
            <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
    ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
        </svg>
    );

const Register = () => {
    const navigate = useNavigate();
    const { loading, handleRegister } = useAuth();

    const [username, setUsername]               = useState("");
    const [email, setEmail]                     = useState("");
    const [password, setPassword]               = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword]       = useState(false);
    const [showConfirm, setShowConfirm]         = useState(false);
    const [passwordTouched, setPasswordTouched] = useState(false);
    const [error, setError]                     = useState("");

    const passedRules  = rules.filter((r) => r.test(password));
    const allRulesMet  = passedRules.length === rules.length;
    const passwordsMatch = password === confirmPassword;

    const validateClient = () => {
        if (!allRulesMet) {
            return "Password does not meet the requirements below.";
        }
        if (!passwordsMatch) {
            return "Passwords do not match.";
        }
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const clientError = validateClient();
        if (clientError) {
            setError(clientError);
            return;
        }

        const result = await handleRegister({ username, email, password });
        if (result?.success) {
            navigate("/");
        } else {
            setError(result?.message || "Something went wrong.");
        }
    };

    if (loading) {
        return (
            <AuthLoader
                title="Creating Account..."
                subtitle="Setting up your profile, please wait"
            />
        );
    }

    return (
        <div className="auth-page-wrapper">
            <AuthBackground />

            <div className="auth-card">
                <div className="auth-icon-badge">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="8.5" cy="7" r="4" />
                        <line x1="20" y1="8" x2="20" y2="14" />
                        <line x1="23" y1="11" x2="17" y2="11" />
                    </svg>
                </div>

                <h1 className="auth-title">Create account</h1>
                <p className="auth-subtitle">Sign up to get started with your account</p>

                <form className="auth-form" onSubmit={handleSubmit} autoComplete="off">
                    {/* Dummy inputs to prevent aggressive browser autofill */}
                    <input type="text" name="prevent_autofill_email" style={{ display: 'none' }} />
                    <input type="password" name="prevent_autofill_pass" style={{ display: 'none' }} />

                    {/* Username */}
                    <div className="auth-input-group">
                        <label htmlFor="username">Username</label>
                        <div className="input-wrapper">
                            <span className="input-icon-left">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </span>
                            <input
                                onChange={(e) => setUsername(e.target.value)}
                                value={username}
                                type="text"
                                id="username"
                                name="username"
                                placeholder="Enter username"
                                autoComplete="off"
                                required
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="auth-input-group">
                        <label htmlFor="email">Email</label>
                        <div className="input-wrapper">
                            <span className="input-icon-left">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                            </span>
                            <input
                                onChange={(e) => setEmail(e.target.value)}
                                value={email}
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter email address"
                                autoComplete="off"
                                required
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="auth-input-group">
                        <label htmlFor="password">Password</label>
                        <div className="input-wrapper has-right-icon">
                            <span className="input-icon-left">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                            </span>
                            <input
                                onChange={(e) => { setPassword(e.target.value); setPasswordTouched(true); }}
                                value={password}
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                placeholder="Enter password"
                                autoComplete="new-password"
                                required
                            />
                            <button type="button" className="input-icon-right" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password">
                                <EyeIcon open={showPassword} />
                            </button>
                        </div>

                        {/* Password strength checklist */}
                        {passwordTouched && (
                            <ul className="password-rules">
                                {rules.map((rule) => {
                                    const passed = rule.test(password);
                                    return (
                                        <li key={rule.id} className={`password-rules__item ${passed ? "passed" : "failed"}`}>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                {passed
                                                    ? <polyline points="20 6 9 17 4 12" />
                                                    : <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
                                                }
                                            </svg>
                                            {rule.label}
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div className="auth-input-group">
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <div className={`input-wrapper has-right-icon${confirmPassword && !passwordsMatch ? " input-wrapper--error" : confirmPassword && passwordsMatch ? " input-wrapper--success" : ""}`}>
                            <span className="input-icon-left">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                </svg>
                            </span>
                            <input
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                value={confirmPassword}
                                type={showConfirm ? "text" : "password"}
                                id="confirmPassword"
                                name="confirmPassword"
                                placeholder="Re-enter your password"
                                autoComplete="new-password"
                                required
                            />
                            <button type="button" className="input-icon-right" onClick={() => setShowConfirm(!showConfirm)} aria-label="Toggle confirm password">
                                <EyeIcon open={showConfirm} />
                            </button>
                        </div>
                        {confirmPassword && !passwordsMatch && (
                            <p className="field-error">Passwords do not match.</p>
                        )}
                        {confirmPassword && passwordsMatch && (
                            <p className="field-success">Passwords match ✓</p>
                        )}
                    </div>

                    {/* Server / submit error */}
                    {error && (
                        <div className="auth-error">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                            {error}
                        </div>
                    )}

                    <button type="submit" className="auth-button" disabled={!allRulesMet || !passwordsMatch || loading}>
                        Register
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;