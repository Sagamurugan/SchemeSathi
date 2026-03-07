'use client';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import { Search, Bot, BookOpen, Shield, ArrowRight, ChevronRight, Globe, Users, Building2 } from 'lucide-react';

export default function HomePage() {
  return (
    <>
      <Navbar links={[
        { href: '/find', label: 'Find Schemes' },
        { href: '/chat', label: 'AI Assistant' },
        { href: '/about', label: 'About' },
      ]} />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">🇮🇳 For Every Indian Citizen</div>
          <h1>
            Discover Government Schemes <span className="highlight">You Deserve</span>
          </h1>
          <p>
            Millions miss out on government benefits. Our AI-powered platform matches you with eligible schemes from 4,000+ central and state programs — in seconds.
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">30+</div>
              <div className="stat-label">Schemes</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">36</div>
              <div className="stat-label">States & UTs</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">AI</div>
              <div className="stat-label">Powered</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/find" className="btn-primary">
              <Search size={20} /> Find Your Schemes <ArrowRight size={18} />
            </Link>
            <Link href="/chat" className="btn-secondary">
              <Bot size={20} /> Ask AI Assistant
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">Three simple steps to find schemes you&apos;re eligible for</p>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>1. Share Your Profile</h3>
            <p>Enter basic details — age, income, occupation, state, and category. Your data stays private and is never stored.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>2. AI Matches Schemes</h3>
            <p>Our intelligent engine analyzes eligibility criteria across 30+ government schemes and ranks them by relevance.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✅</div>
            <h3>3. Apply with Guidance</h3>
            <p>Get step-by-step application instructions, required documents list, and direct links to official portals.</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="features-section">
        <h2 className="section-title">Scheme Categories</h2>
        <p className="section-subtitle">We cover schemes across all major welfare areas</p>
        <div className="features-grid">
          {[
            { icon: '🌾', title: 'Agriculture', desc: 'PM-KISAN, Fasal Bima, KCC and more' },
            { icon: '🏥', title: 'Healthcare', desc: 'Ayushman Bharat, Maternity benefits' },
            { icon: '🏠', title: 'Housing', desc: 'PM Awas Yojana for affordable homes' },
            { icon: '📚', title: 'Education', desc: 'Scholarships for SC/ST/OBC/Minority students' },
            { icon: '💼', title: 'Business & Startups', desc: 'MUDRA, Stand-Up India, Startup India' },
            { icon: '👩', title: 'Women & Child', desc: 'Sukanya Samriddhi, Ujjwala, maternity aid' },
            { icon: '👴', title: 'Senior Citizens', desc: 'Old age pension, insurance schemes' },
            { icon: '🔧', title: 'Skill Development', desc: 'Skill India, PMKVY, Apprenticeship' },
            { icon: '🛡️', title: 'Insurance & Pension', desc: 'PMSBY, PMJJBY, Atal Pension Yojana' },
          ].map((cat, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{cat.icon}</div>
              <h3>{cat.title}</h3>
              <p>{cat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="tricolor-bar" />
        <div className="footer-links">
          <Link href="/find">Find Schemes</Link>
          <Link href="/chat">AI Chat</Link>
          <Link href="/about">About</Link>
          <a href="https://myscheme.gov.in" target="_blank" rel="noopener">myScheme.gov.in</a>
        </div>
        <p>SchemeSathi — AI-Powered Government Scheme Discovery Platform</p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.75rem' }}>
          Data sourced from official government portals. This is a hackathon project for educational purposes.
        </p>
      </footer>
    </>
  );
}
