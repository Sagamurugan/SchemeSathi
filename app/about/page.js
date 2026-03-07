'use client';
import Link from 'next/link';
import { Github, Users, Code, Target, Lightbulb, Shield, Globe, Brain, ArrowRight } from 'lucide-react';
import Navbar from '../../components/Navbar';

export default function AboutPage() {
    return (
        <>
            <Navbar links={[
                { href: '/', label: 'Home' },
                { href: '/find', label: 'Find Schemes' },
                { href: '/chat', label: 'AI Assistant' },
            ]} />

            <div className="page-container" style={{ maxWidth: '900px' }}>
                <h1 className="page-title">About SchemeSathi</h1>
                <p className="page-subtitle">AI-Powered Government Scheme Discovery for Every Indian Citizen</p>

                {/* Problem Statement */}
                <div className="form-card" style={{ marginBottom: '1.5rem' }}>
                    <div className="feature-icon">🎯</div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.75rem' }}>The Problem</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                        India has <strong style={{ color: 'var(--accent-saffron)' }}>4,000+ government schemes</strong> across central and state levels, but millions of eligible citizens miss out because:
                    </p>
                    <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1.2rem', marginTop: '0.75rem', lineHeight: 2 }}>
                        <li>Eligibility criteria are complex and scattered across multiple portals</li>
                        <li>Language barriers prevent access for non-English speakers</li>
                        <li>No single tool provides <strong style={{ color: 'var(--text-primary)' }}>personalized, actionable</strong> recommendations</li>
                        <li>Low digital literacy makes navigation of government websites difficult</li>
                    </ul>
                </div>

                {/* Solution */}
                <div className="form-card" style={{ marginBottom: '1.5rem' }}>
                    <div className="feature-icon">💡</div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.75rem' }}>Our Solution</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                        <strong style={{ color: 'var(--accent-saffron)' }}>SchemeSathi</strong> is an AI-powered platform that simplifies government scheme discovery:
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                        {[
                            { icon: '📝', title: 'Simple Input', desc: 'Just age, income, occupation, state and category' },
                            { icon: '🤖', title: 'AI Matching', desc: 'Intelligent eligibility engine with relevance scoring' },
                            { icon: '📊', title: 'Compare Schemes', desc: 'Side-by-side comparison of up to 3 schemes' },
                            { icon: '🎤', title: 'Voice Input', desc: 'Speak your questions — no typing needed' },
                            { icon: '🗣️', title: 'Bilingual', desc: 'Full Hindi + English support' },
                            { icon: '📄', title: 'PDF Export', desc: 'Download matched schemes for offline use' },
                        ].map((f, i) => (
                            <div key={i} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', padding: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{f.icon}</div>
                                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.25rem' }}>{f.title}</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{f.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tech Stack */}
                <div className="form-card" style={{ marginBottom: '1.5rem' }}>
                    <div className="feature-icon">⚡</div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.75rem' }}>Tech Stack</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem', marginTop: '0.5rem' }}>
                        {[
                            { label: 'Frontend', value: 'Next.js 14 + React', color: '#61dafb' },
                            { label: 'AI/LLM', value: 'Groq (LLaMA 3.3 70B)', color: '#ff9933' },
                            { label: 'Voice', value: 'Web Speech API', color: '#00c853' },
                            { label: 'Styling', value: 'Vanilla CSS', color: '#7c4dff' },
                            { label: 'Data', value: '30+ Real Schemes', color: '#ff4081' },
                            { label: 'Deploy', value: 'Vercel', color: '#448aff' },
                        ].map((t, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: t.color, flexShrink: 0 }} />
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.label}</div>
                                    <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>{t.value}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Impact */}
                <div className="form-card" style={{ marginBottom: '1.5rem' }}>
                    <div className="feature-icon">📈</div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.75rem' }}>Potential Impact</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', textAlign: 'center', marginTop: '1rem' }}>
                        {[
                            { num: '80Cr+', label: 'Potential Beneficiaries' },
                            { num: '₹7L Cr', label: 'Govt Welfare Budget' },
                            { num: '30+', label: 'Schemes Covered' },
                            { num: '36', label: 'States & UTs' },
                        ].map((s, i) => (
                            <div key={i}>
                                <div style={{ fontSize: '1.8rem', fontWeight: 800, background: 'var(--gradient-saffron)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.num}</div>
                                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Data Source */}
                <div className="form-card" style={{ marginBottom: '1.5rem' }}>
                    <div className="feature-icon">🔗</div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.75rem' }}>Data Sources</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        All scheme data is sourced from official government portals:
                    </p>
                    <ul style={{ color: 'var(--text-secondary)', paddingLeft: '1.2rem', marginTop: '0.5rem', lineHeight: 2, fontSize: '0.9rem' }}>
                        <li><a href="https://myscheme.gov.in" target="_blank" style={{ color: 'var(--accent-blue)' }}>myScheme.gov.in</a> — National Scheme Portal by NeGD/MeitY</li>
                        <li><a href="https://scholarships.gov.in" target="_blank" style={{ color: 'var(--accent-blue)' }}>scholarships.gov.in</a> — National Scholarship Portal</li>
                        <li>Individual ministry and scheme official websites</li>
                    </ul>
                </div>

                {/* CTA */}
                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                    <Link href="/find" className="btn-primary">
                        Find Your Schemes Now <ArrowRight size={18} />
                    </Link>
                </div>
            </div>

            <footer className="footer">
                <div className="tricolor-bar" />
                <p>SchemeSathi — Built for National Level Hackathon</p>
                <p style={{ marginTop: '0.5rem', fontSize: '0.75rem' }}>
                    An AI-powered solution for bridging the gap between citizens and government welfare schemes
                </p>
            </footer>
        </>
    );
}
