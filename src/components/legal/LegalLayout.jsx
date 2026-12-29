import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  ShieldCheck,
  FileText,
  ArrowLeft,
  Calendar,
  Mail,
  Sun,
  Moon,
  Printer,
} from 'lucide-react';
import '../../pages/legal/legal.css';

export default function LegalLayout({
  badgeText,
  title,
  subtitle,
  lastUpdated,
  appliesTo,
  highlights = [],
  sections = [],
}) {
  const { theme, toggleTheme } = useAuth();
  const location = useLocation();
  const isPrivacy = location.pathname.includes('privacy');

  return (
    <div className="legal-page">
      <header className="legal-topbar">
        <div className="legal-topbar-inner">
          <Link to="/" className="legal-brand">
            <img src="/adixon-logo.png" alt="Adixon Clinic OS" />
            <span className="legal-brand-divider" />
            <span className="legal-brand-label">Legal &amp; Compliance</span>
          </Link>

          <nav className="legal-nav-tabs" aria-label="Legal documents">
            <Link
              to="/privacy-policy"
              className={`legal-nav-tab ${isPrivacy ? 'active' : ''}`}
            >
              <ShieldCheck size={14} />
              Privacy Policy
            </Link>
            <Link
              to="/terms-and-conditions"
              className={`legal-nav-tab ${!isPrivacy ? 'active' : ''}`}
            >
              <FileText size={14} />
              Terms &amp; Conditions
            </Link>
          </nav>

          <div className="legal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              style={{ fontSize: '12px', padding: '7px 12px', gap: '6px' }}
              onClick={() => window.print()}
              title="Print or save as PDF"
            >
              <Printer size={14} />
              Print
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ fontSize: '12px', padding: '7px 10px' }}
              onClick={toggleTheme}
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
              aria-label="Toggle color theme"
            >
              {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
            </button>
            <Link
              to="/"
              className="btn btn-primary"
              style={{ fontSize: '12px', padding: '7px 14px', gap: '6px', textDecoration: 'none' }}
            >
              <ArrowLeft size={14} />
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      <main className="legal-main">
        <section className="legal-hero">
          <div className="legal-hero-top">
            <div>
              <div className="legal-badge">
                {isPrivacy ? <ShieldCheck size={14} /> : <FileText size={14} />}
                {badgeText}
              </div>
              <h1 className="legal-title">{title}</h1>
              <p className="legal-subtitle">{subtitle}</p>
            </div>
          </div>

          <div className="legal-meta-row">
            <span className="legal-meta-item">
              <Calendar size={14} style={{ color: 'var(--color-primary)' }} />
              <strong>Last Updated:</strong> {lastUpdated}
            </span>
            <span className="legal-meta-item">
              <strong>Applies To:</strong> {appliesTo}
            </span>
            <span className="legal-meta-item">
              <Mail size={14} style={{ color: 'var(--color-primary)' }} />
              <strong>Contact:</strong>{' '}
              <a
                href="mailto:adixonclinicos@gmail.com"
                style={{ color: 'var(--color-primary)', textDecoration: 'none' }}
              >
                adixonclinicos@gmail.com
              </a>
            </span>
          </div>

          {highlights.length > 0 && (
            <div className="legal-highlights">
              {highlights.map((item) => (
                <div className="legal-highlight-box" key={item.label}>
                  <div className="legal-highlight-label">{item.label}</div>
                  <div className="legal-highlight-text">{item.text}</div>
                </div>
              ))}
            </div>
          )}
        </section>

        <div className="legal-grid">
          <aside className="legal-toc" aria-label="Table of contents">
            <div className="legal-toc-title">On This Page</div>
            <ul className="legal-toc-list">
              {sections.map((section, idx) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="legal-toc-link">
                    {idx + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <div className="legal-content">
            {sections.map((section, idx) => (
              <section
                id={section.id}
                key={section.id}
                className="legal-section"
              >
                <div className="legal-section-header">
                  <span className="legal-section-number">{idx + 1}</span>
                  <h2 className="legal-section-title">{section.title}</h2>
                </div>
                <div className="legal-section-body">{section.content}</div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <footer className="legal-footer">
        <div className="legal-footer-inner">
          <div>
            &copy; {new Date().getFullYear()} Adixon Clinic OS &middot; Designed & Developed by{' '}
            <a
              href="https://wa.me/917347539411"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tuba Tree
            </a>
          </div>
          <div className="legal-footer-links">
            <Link to="/">Home</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            <a href="mailto:adixonclinicos@gmail.com">adixonclinicos@gmail.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
