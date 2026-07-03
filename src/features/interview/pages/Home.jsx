import React, { useState, useRef, useEffect } from 'react'
import "../style/home.scss"
import { useInterview } from '../hooks/useInterview.js'
import { useNavigate } from 'react-router'
import { useAuth } from '../../auth/hooks/useAuth.js'
import AuthLoader from '../../auth/components/AuthLoader.jsx'

const Home = () => {

    const { generating, generateReport, reports } = useInterview()
    const { user, handleLogout } = useAuth()
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const [fileName, setFileName] = useState(null)
    const [showMenu, setShowMenu] = useState(false)
    const resumeInputRef = useRef()
    const greetingRef = useRef()
    const navigate = useNavigate()

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return "Good morning";
        if (hour < 18) return "Good afternoon";
        return "Good evening";
    };

    // Close menu when clicking outside
    useEffect(() => {
        const handleOutsideClick = (e) => {
            if (greetingRef.current && !greetingRef.current.contains(e.target)) {
                setShowMenu(false)
            }
        }
        document.addEventListener('mousedown', handleOutsideClick)
        return () => document.removeEventListener('mousedown', handleOutsideClick)
    }, [])

    const handleGenerateReport = async () => {
        const resumeFile = resumeInputRef.current.files[0]
        const data = await generateReport({ jobDescription, selfDescription, resumeFile })
        if (!data) {
            alert("Failed to generate report. Please try again.")
            return
        }
        navigate(`/interview/${data._id}`)
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0]
        setFileName(file ? file.name : null)
    }

    if (generating) {
        return (
            <AuthLoader
                title="Generating Strategy..."
                subtitle="Our AI is building your interview plan"
            />
        )
    }



    return (
        <div className='home-page'>

            {/* User Greeting */}
            {user && (
                <div className='user-greeting' ref={greetingRef}>
                    <button
                        className='user-greeting__trigger'
                        onClick={() => setShowMenu(m => !m)}
                    >
                        <span className='user-greeting__avatar'>
                            {(user.username || 'U')[0].toUpperCase()}
                        </span>
                        <span>
                            {getGreeting()}, <strong>{user.username || 'User'}</strong>
                        </span>
                        <svg
                            className={`user-greeting__chevron${showMenu ? ' open' : ''}`}
                            xmlns="http://www.w3.org/2000/svg" width="14" height="14"
                            viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                        >
                            <polyline points="6 9 12 15 18 9" />
                        </svg>
                    </button>

                    {showMenu && (
                        <div className='user-greeting__menu'>
                            <button
                                className='user-greeting__menu-item user-greeting__menu-item--logout'
                                onClick={() => { handleLogout(); setShowMenu(false) }}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                    <polyline points="16 17 21 12 16 7" />
                                    <line x1="21" y1="12" x2="9" y2="12" />
                                </svg>
                                Log out
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* ── Cosmic SVG Background ── */}
            <div className='home-bg'>
                <svg viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
                    <defs>
                        <radialGradient id="hbg" cx="30%" cy="30%" r="80%">
                            <stop offset="0%" stopColor="#161224" />
                            <stop offset="50%" stopColor="#0d0915" />
                            <stop offset="100%" stopColor="#050308" />
                        </radialGradient>
                        <linearGradient id="moonH" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#db2777" />
                            <stop offset="40%" stopColor="#9d174d" />
                            <stop offset="100%" stopColor="#1e1b4b" />
                        </linearGradient>
                        <filter id="moonGlowH" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="b1" />
                            <feGaussianBlur in="SourceGraphic" stdDeviation="36" result="b2" />
                            <feMerge><feMergeNode in="b2" /><feMergeNode in="b1" /><feMergeNode in="SourceGraphic" /></feMerge>
                        </filter>
                        <linearGradient id="wH" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#db2777" stopOpacity="0.8" />
                            <stop offset="50%" stopColor="#9d174d" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="mF" x1="50%" y1="0%" x2="50%" y2="100%">
                            <stop offset="0%" stopColor="#120e20" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#050308" />
                        </linearGradient>
                        <linearGradient id="mB" x1="50%" y1="0%" x2="50%" y2="100%">
                            <stop offset="0%" stopColor="#1e1435" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#080512" />
                        </linearGradient>
                    </defs>

                    <rect width="1440" height="900" fill="url(#hbg)" />

                    {/* Stars */}
                    <g opacity="0.55">
                        {[
                            [100, 150, 1.5], [250, 80, 1], [350, 220, 2], [500, 120, 1.2], [680, 280, 1.5],
                            [800, 100, 2], [950, 180, 1], [1100, 90, 1.5], [1250, 250, 2], [1380, 140, 1.2],
                            [180, 280, 1], [420, 190, 1.5], [720, 220, 1.2], [1020, 130, 1.5]
                        ].map(([cx, cy, r], i) => (
                            <circle key={i} cx={cx} cy={cy} r={r} fill={i > 9 ? "#db2777" : "#fff"} opacity={0.5 + Math.random() * 0.4} />
                        ))}
                    </g>

                    {/* Moon */}
                    <circle cx="120" cy="200" r="60" fill="url(#moonH)" filter="url(#moonGlowH)" />

                    {/* Mountains */}
                    <path d="M-50 950 L-50 680 C150 630 250 650 400 580 C550 510 750 620 950 570 C1150 520 1300 640 1500 590 L1500 950 Z" fill="url(#mB)" />
                    <path d="M-50 950 L-50 740 C100 680 280 730 450 660 C620 590 850 710 1050 650 C1250 590 1350 700 1500 640 L1500 950 Z" fill="url(#mF)" />

                    {/* Wave Ribbons */}
                    <g style={{ mixBlendMode: "screen" }}>
                        <path d="M-50 520 C 250 450, 450 700, 850 580 C 1150 490, 1300 680, 1500 560" stroke="url(#wH)" strokeWidth="3" fill="none" opacity="0.8" />
                        <path d="M-50 535 C 250 465, 450 715, 850 595 C 1150 505, 1300 695, 1500 575" stroke="url(#wH)" strokeWidth="1.5" fill="none" opacity="0.55" />
                        <path d="M-50 550 C 250 480, 450 730, 850 610 C 1150 520, 1300 710, 1500 590" stroke="url(#wH)" strokeWidth="0.8" fill="none" opacity="0.35" />
                    </g>
                </svg>
            </div>

            {/* Content */}
            <div className='home-content'>

                {/* Header */}
                <header className='page-header'>
                    <h1>
                        Create Your Custom <span className='highlight'>Interview Plan</span>
                        <span className='star-icon'>✦</span>
                    </h1>
                    <p>Let our AI analyze the job requirements and your unique profile<br className='br-desktop' /> to build a winning strategy.</p>
                </header>

                {/* Main Card */}
                <div className='interview-card'>
                    <div className='interview-card__body'>

                        {/* Left Panel – Job Description */}
                        <div className='panel panel--left'>
                            <div className='panel__header'>
                                <span className='panel__icon'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                                    </svg>
                                </span>
                                <h2>Target Job Description</h2>
                                <span className='badge badge--required'>Required</span>
                            </div>
                            <textarea
                                className='panel__textarea'
                                onChange={(e) => setJobDescription(e.target.value)}
                                value={jobDescription}
                                placeholder={`Paste the full job description here...\ne.g. "Senior Frontend Engineer at Google requires proficiency in React, TypeScript and large-scale system design..."`}
                                maxLength={5000}
                            />
                            <div className='char-counter'>{jobDescription.length} / 5000 chars</div>
                        </div>

                        {/* Divider */}
                        <div className='panel-divider' />

                        {/* Right Panel – Profile */}
                        <div className='panel panel--right'>
                            <div className='panel__header'>
                                <span className='panel__icon'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                </span>
                                <h2>Your Profile</h2>
                            </div>

                            {/* Upload Resume */}
                            <div className='upload-section'>
                                <label className='section-label'>
                                    Upload Resume
                                    <span className='badge badge--best'>Best Results</span>
                                </label>
                                <label className={`dropzone${fileName ? ' has-file' : ''}`} htmlFor='resume'>
                                    <span className='dropzone__icon'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="16 16 12 12 8 16" />
                                            <line x1="12" y1="12" x2="12" y2="21" />
                                            <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                                        </svg>
                                    </span>
                                    <p className='dropzone__title'>
                                        {fileName ? fileName : 'Click to upload or drag & drop'}
                                    </p>
                                    <p className='dropzone__subtitle'>PDF or DOCX (Max 5MB)</p>
                                    <input
                                        ref={resumeInputRef}
                                        hidden
                                        type='file'
                                        id='resume'
                                        name='resume'
                                        accept='.pdf,.docx'
                                        onChange={handleFileChange}
                                    />
                                </label>
                            </div>

                            {/* OR Divider */}
                            <div className='or-divider'><span>OR</span></div>

                            {/* Quick Self-Description */}
                            <div className='self-description'>
                                <label className='section-label' htmlFor='selfDescription'>Quick Self-Description</label>
                                <textarea
                                    id='selfDescription'
                                    name='selfDescription'
                                    className='panel__textarea panel__textarea--short'
                                    onChange={(e) => setSelfDescription(e.target.value)}
                                    value={selfDescription}
                                    placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                                />
                            </div>

                            {/* Info Box */}
                            <div className='info-box'>
                                <span className='info-box__icon'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                                        <circle cx="12" cy="12" r="10" />
                                        <line x1="12" y1="8" x2="12" y2="12" stroke="#1a1f27" strokeWidth="2" />
                                        <line x1="12" y1="16" x2="12.01" y2="16" stroke="#1a1f27" strokeWidth="2" />
                                    </svg>
                                </span>
                                <p>Either a <strong>Resume</strong> or a <strong>Self Description</strong> is required to generate a personalized plan.</p>
                            </div>
                        </div>
                    </div>

                    {/* Card Footer */}
                    <div className='interview-card__footer'>
                        <span className='footer-info'>
                            <span className='footer-icon'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
                                </svg>
                            </span>
                            AI-Powered Strategy Generation &bull; Approx 30s
                        </span>
                        <button onClick={handleGenerateReport} className='generate-btn'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
                            </svg>
                            Generate My Interview Strategy
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Recent Reports */}
                {reports.length > 0 && (
                    <section className='recent-reports'>
                        <div className='recent-reports__header'>
                            <div className='recent-reports__title-wrap'>
                                <span className='recent-reports__icon'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
                                </span>
                                <h2>My Recent Interview Plan History</h2>
                            </div>
                            <span className='recent-reports__count'>{reports.length} plan{reports.length !== 1 ? 's' : ''}</span>
                        </div>
                        <ul className='reports-list'>
                            {reports.map((report, idx) => {
                                const scoreClass = report.matchScore >= 80 ? 'score--high' : report.matchScore >= 60 ? 'score--mid' : 'score--low'
                                const relativeDate = (() => {
                                    const diff = Date.now() - new Date(report.createdAt)
                                    const days = Math.floor(diff / 86400000)
                                    if (days === 0) return 'Today'
                                    if (days === 1) return 'Yesterday'
                                    if (days < 7) return `${days} days ago`
                                    return new Date(report.createdAt).toLocaleDateString()
                                })()
                                return (
                                    <li
                                        key={report._id}
                                        className='report-item'
                                        style={{ animationDelay: `${idx * 0.07}s` }}
                                        onClick={() => navigate(`/interview/${report._id}`)}
                                    >
                                        <div className='report-item__top'>
                                            <div className={`report-item__score-ring ${scoreClass}`} style={{ '--pct': report.matchScore ?? 0 }}>
                                                <div className='report-item__score-inner'>
                                                    <span className='report-item__score-val'>{report.matchScore ?? '--'}</span>
                                                    {report.matchScore != null && <span className='report-item__score-pct'>%</span>}
                                                </div>
                                            </div>
                                            <svg className='report-item__arrow' xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                                        </div>
                                        <div className='report-item__body'>
                                            <h3 className='report-item__title'>{report.title || 'Untitled Position'}</h3>
                                            <div className='report-item__meta'>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                                                {relativeDate}
                                            </div>
                                            <span className={`report-item__score-label ${scoreClass}`}>
                                                {report.matchScore >= 80 ? '✦ Strong match' : report.matchScore >= 60 ? '✦ Good match' : '✦ Needs work'}
                                            </span>
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    </section>
                )}

                {/* Page Footer */}
                <footer className='page-footer'>
                    <a href='#'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                        Privacy Policy
                    </a>
                    <span className='footer-sep' />
                    <a href='#'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                        </svg>
                        Terms of Service
                    </a>
                    <span className='footer-sep' />
                    <a href='#'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                            <line x1="12" y1="17" x2="12.01" y2="17" />
                        </svg>
                        Help Center
                    </a>
                </footer>
            </div>
        </div>
    )
}

export default Home