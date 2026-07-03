import React, { useState, useEffect } from 'react'
import '../style/interview.scss'
import { useInterview } from '../hooks/useInterview.js'
import { useNavigate, useParams } from 'react-router'



const NAV_ITEMS = [
    {
        id: 'technical', label: 'Technical Questions',
        icon: (<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>)
    },
    {
        id: 'behavioral', label: 'Behavioral Questions',
        icon: (<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>)
    },
    {
        id: 'roadmap', label: 'Road Map',
        icon: (<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11" /></svg>)
    },
]

const QuestionCard = ({ item, index }) => {
    const [open, setOpen] = useState(false)
    return (
        <div className={`q-card ${open ? 'q-card--open' : ''}`}>
            <div className='q-card__header' onClick={() => setOpen(o => !o)}>
                <span className='q-card__index'>Q{index + 1}</span>
                <p className='q-card__question'>{item.question}</p>
                <span className={`q-card__chevron ${open ? 'q-card__chevron--open' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
                </span>
            </div>
            {open && (
                <div className='q-card__body'>
                    <div className='q-card__section'>
                        <span className='q-card__tag q-card__tag--intention'>Intention</span>
                        <p>{item.intention}</p>
                    </div>
                    <div className='q-card__section'>
                        <span className='q-card__tag q-card__tag--answer'>Model Answer</span>
                        <p>{item.answer}</p>
                    </div>
                </div>
            )}
        </div>
    )
}

const RoadMapDay = ({ day, index }) => (
    <div className='roadmap-day' style={{ animationDelay: `${index * 0.08}s` }}>
        <div className='roadmap-day__dot'>
            <span>{day.day}</span>
        </div>
        <div className='roadmap-day__card'>
            <div className='roadmap-day__header'>
                <span className='roadmap-day__badge'>Day {day.day}</span>
                <h3 className='roadmap-day__focus'>{day.focus}</h3>
            </div>
            <ul className='roadmap-day__tasks'>
                {day.tasks.map((task, i) => (
                    <li key={i}>
                        <span className='roadmap-day__bullet' />
                        {task}
                    </li>
                ))}
            </ul>
        </div>
    </div>
)

const Interview = () => {
    const [activeNav, setActiveNav] = useState('technical')
    const { report, getReportById, loading, getResumePdf } = useInterview()
    const { interviewId } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        }
    }, [interviewId])



    if (loading || !report) {
        return (
            <main className='loading-screen'>
                <div className='loading-spinner' />
                <h1>Loading your interview plan...</h1>
            </main>
        )
    }

    const scoreColor =
        report.matchScore >= 80 ? 'score--high' :
            report.matchScore >= 60 ? 'score--mid' : 'score--low'

    const scoreGradient =
        report.matchScore >= 80 ? 'conic-gradient(#34d399 0% calc(var(--pct) * 1%), rgba(255,255,255,0.06) 0%)' :
            report.matchScore >= 60 ? 'conic-gradient(#fbbf24 0% calc(var(--pct) * 1%), rgba(255,255,255,0.06) 0%)' :
                'conic-gradient(#db2777 0% calc(var(--pct) * 1%), rgba(255,255,255,0.06) 0%)'

    return (
        <div className='iv-page'>

            {/* Glow blobs */}
            <div className='iv-glow iv-glow--tr' />
            <div className='iv-glow iv-glow--bl' />

            {/* Top Bar */}
            <header className='iv-topbar'>
                <button className='iv-topbar__home' onClick={() => navigate('/')}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                    Go to Home
                </button>

                <div className='iv-topbar__brand'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956Z" /></svg>
                    Interview Prep
                </div>

                <button className='iv-topbar__download' onClick={() => getResumePdf(interviewId)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                    Download Resume
                </button>
            </header>

            {/* Main layout */}
            <div className='iv-layout'>

                {/* Left Sidebar — Sidebar Score + Gaps */}
                <aside className='iv-sidebar'>
                    <div className='iv-score-card'>
                        <p className='iv-score-card__label'>Match Score</p>
                        <div
                            className={`iv-score-card__ring ${scoreColor}`}
                            style={{ '--pct': report.matchScore ?? 0 }}
                        >
                            <div className='iv-score-card__inner'>
                                <span className='iv-score-card__value'>{report.matchScore ?? '--'}</span>
                                {report.matchScore != null && <span className='iv-score-card__pct'>%</span>}
                            </div>
                        </div>
                        <p className={`iv-score-card__sub ${scoreColor}`}>
                            {report.matchScore == null
                                ? 'No score available'
                                : report.matchScore >= 80 ? '✦ Strong match for this role'
                                    : report.matchScore >= 60 ? '✦ Good match for this role'
                                        : '✦ Needs improvement'}
                        </p>
                    </div>

                    <div className='iv-divider' />

                    <div className='iv-gaps'>
                        <p className='iv-gaps__label'>Skill Gaps</p>
                        <div className='iv-gaps__list'>
                            {report.skillGaps?.length > 0
                                ? report.skillGaps.map((gap, i) => {
                                    const sev = (gap.severity ?? 'low').toLowerCase()
                                    return (
                                        <span key={i} className={`iv-gap-tag iv-gap-tag--${sev}`}>
                                            {gap.skill}
                                            <em className='iv-gap-tag__sev'>{sev}</em>
                                        </span>
                                    )
                                })
                                : <p className='iv-gaps__empty'>No skill gaps identified.</p>
                            }
                        </div>
                    </div>
                </aside>

                {/* Center — Nav + Content */}
                <div className='iv-main'>
                    {/* Nav tabs */}
                    <nav className='iv-nav'>
                        {NAV_ITEMS.map(item => (
                            <button
                                key={item.id}
                                className={`iv-nav__tab ${activeNav === item.id ? 'iv-nav__tab--active' : ''}`}
                                onClick={() => setActiveNav(item.id)}
                            >
                                <span className='iv-nav__icon'>{item.icon}</span>
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    {/* Content panels */}
                    <div className='iv-panel'>
                        {activeNav === 'technical' && (
                            <section className='iv-section'>
                                <div className='iv-section__header'>
                                    <div className='iv-section__title-wrap'>
                                        <span className='iv-section__icon'>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
                                        </span>
                                        <h2>Technical Questions</h2>
                                    </div>
                                    <span className='iv-section__count'>{report.technicalQuestions?.length ?? 0} questions</span>
                                </div>
                                <div className='q-list'>
                                    {report.technicalQuestions?.length > 0
                                        ? report.technicalQuestions.map((q, i) => (
                                            <QuestionCard key={i} item={q} index={i} />
                                        ))
                                        : <p className='iv-empty'>No technical questions available. Please generate a new report.</p>
                                    }
                                </div>
                            </section>
                        )}

                        {activeNav === 'behavioral' && (
                            <section className='iv-section'>
                                <div className='iv-section__header'>
                                    <div className='iv-section__title-wrap'>
                                        <span className='iv-section__icon'>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                                        </span>
                                        <h2>Behavioral Questions</h2>
                                    </div>
                                    <span className='iv-section__count'>{report.behavioralQuestions?.length ?? 0} questions</span>
                                </div>
                                <div className='q-list'>
                                    {report.behavioralQuestions?.length > 0
                                        ? report.behavioralQuestions.map((q, i) => (
                                            <QuestionCard key={i} item={q} index={i} />
                                        ))
                                        : <p className='iv-empty'>No behavioral questions available. Please generate a new report.</p>
                                    }
                                </div>
                            </section>
                        )}

                        {activeNav === 'roadmap' && (
                            <section className='iv-section'>
                                <div className='iv-section__header'>
                                    <div className='iv-section__title-wrap'>
                                        <span className='iv-section__icon'>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11" /></svg>
                                        </span>
                                        <h2>Preparation Road Map</h2>
                                    </div>
                                    <span className='iv-section__count'>{report.preparationPlan?.length ?? 0}-day plan</span>
                                </div>
                                <div className='roadmap-list'>
                                    {report.preparationPlan?.length > 0
                                        ? report.preparationPlan.map((day, i) => (
                                            <RoadMapDay key={day.day} day={day} index={i} />
                                        ))
                                        : <p className='iv-empty'>No preparation plan available. Please generate a new report.</p>
                                    }
                                </div>
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Interview