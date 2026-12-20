import React from 'react';
import { Link } from 'react-router-dom';
import {
  Stethoscope,
  ArrowRight,
  Users,
  CalendarDays,
  FileSpreadsheet,
  Pill,
  FileBadge,
  FileText,
  Lock,
  CheckCircle2,
  Sun,
  Moon,
  Hospital,
  UserCheck,
  Sparkles,
  ShieldCheck,
  ClipboardCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './LandingPage.css';

const CLINICAL_FEATURES = [
  {
    icon: <Users size={20} />,
    title: 'Patients & EHR',
    description: 'Centralized patient profiles, demographics, allergies, medical history, and follow-up records tailored to your clinic.',
  },
  {
    icon: <CalendarDays size={20} />,
    title: 'Appointments & Scheduling',
    description: 'Book consultations, track daily queues, and keep doctors and front-desk staff aligned on every scheduled visit.',
  },
  {
    icon: <FileSpreadsheet size={20} />,
    title: 'Digital Prescriptions',
    description: 'Create structured prescriptions with reusable templates and export print-ready branded PDFs in seconds.',
  },
  {
    icon: <Pill size={20} />,
    title: 'Medicines & Stock',
    description: 'Maintain your clinic-specific medicine catalog with fast autocomplete suggestions and bulk spreadsheet imports.',
  },
  {
    icon: <FileBadge size={20} />,
    title: 'Certificates & Consents',
    description: 'Generate medical certificates, recovery instruction sheets, and consent forms with instant PDF previews.',
  },
  {
    icon: <FileText size={20} />,
    title: 'PDF Template Studio',
    description: 'Customize logos, headers, and document layouts so every prescription and form reflects your clinic brand.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Set up your clinic',
    description: 'Configure your clinic details, branding, logo, and add doctors or reception staff with custom access permissions.',
  },
  {
    step: '02',
    title: 'Manage patients & visits',
    description: 'Register patients, schedule appointments, filter records quickly, and keep every visit and allergy history organized.',
  },
  {
    step: '03',
    title: 'Prescribe & print documents',
    description: 'Issue prescriptions, medical certificates, instructions, and consent PDFs effortlessly from reusable clinic templates.',
  },
];

const WORKSPACE_HIGHLIGHTS = [
  {
    icon: <Users size={16} style={{ color: '#0d9488' }} />,
    bg: 'rgba(13, 148, 136, 0.12)',
    title: 'Patient Directory & EHR',
    meta: 'Profiles, allergies, history & visit logs',
  },
  {
    icon: <CalendarDays size={16} style={{ color: 'var(--color-primary)' }} />,
    bg: 'var(--color-primary-light)',
    title: 'Daily Appointments',
    meta: 'Real-time booking & status tracking',
  },
  {
    icon: <FileSpreadsheet size={16} style={{ color: '#0d9488' }} />,
    bg: 'rgba(13, 148, 136, 0.12)',
    title: 'Prescriptions & PDFs',
    meta: 'Custom templates & instant exports',
  },
  {
    icon: <ClipboardCheck size={16} style={{ color: 'var(--color-warning)' }} />,
    bg: 'var(--color-warning-light)',
    title: 'Certificates, Consents & Stock',
    meta: 'All clinic documents in one place',
  },
];

const SECURITY_PILLARS = [
  {
    icon: <UserCheck size={16} style={{ color: 'var(--color-accent)' }} />,
    title: 'Doctor & Staff Roles',
    description: 'Doctors manage clinic settings while staff members only see the sections and actions permitted for their role.',
  },
  {
    icon: <Hospital size={16} style={{ color: 'var(--color-primary)' }} />,
    title: 'Isolated Clinic Workspace',
    description: 'Every clinic keeps its own patients, prescriptions, medicine catalog, and templates neatly separated.',
  },
  {
    icon: <Lock size={16} style={{ color: '#0d9488' }} />,
    title: 'Protected Sign-In',
    description: 'Verified authentication with Google sign-in, OTP password recovery, and live session protection.',
  },
  {
    icon: <Sparkles size={16} style={{ color: 'var(--color-warning)' }} />,
    title: 'Built for Daily Speed',
    description: 'Responsive light and dark interface with quick search so busy clinics can work smoothly on any screen.',
  },
];

export default function LandingPage() {
  const { user, theme, toggleTheme } = useAuth();
  const isDoctorOrStaff = user && user.role !== 'admin';

  return (
    <div className="landing-page">
      {/* Sticky Header */}
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <Link to="/" className="landing-brand">
            <img src="/adixon-logo.png" alt="Adixon Clinic OS" />
            <span className="landing-brand-tag">Clinic OS</span>
          </Link>

          <nav className="landing-nav-links" aria-label="Main navigation">
            <a href="#features" className="landing-nav-link">Features</a>
            <a href="#workflow" className="landing-nav-link">How It Works</a>
            <a href="#security" className="landing-nav-link">Security</a>
            <Link to="/privacy-policy" className="landing-nav-link">Privacy</Link>
          </nav>

          <div className="landing-nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
              aria-label="Toggle color theme"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <Link
              to="/doctor"
              className="btn btn-primary"
              style={{ fontSize: '13px', padding: '8px 16px', textDecoration: 'none', gap: '6px' }}
            >
              <Stethoscope size={14} />
              {isDoctorOrStaff ? 'Open Dashboard' : 'Doctor Portal'}
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="landing-hero">
        <div className="landing-hero-grid">
          <div>
            <div className="landing-hero-badge">
              <span className="landing-hero-badge-dot" />
              All-in-One Clinic Operating System
            </div>

            <h1 className="landing-hero-title">
              One simple OS for{' '}
              <span className="landing-hero-accent">every clinic to manage patients and care.</span>
            </h1>

            <p className="landing-hero-subtitle">
              Adixon Clinic OS empowers any clinic to organize patient records, schedule appointments,
              issue digital prescriptions, track medicines, and manage staff — all from one secure workspace.
            </p>

            <div className="landing-hero-cta">
              <Link to="/doctor" className="landing-btn-lg landing-btn-doctor">
                <Stethoscope size={18} />
                {isDoctorOrStaff ? 'Go to Dashboard' : 'Open Doctor Portal'}
                <ArrowRight size={16} />
              </Link>
              <a href="#features" className="landing-btn-lg landing-btn-secondary">
                Explore Features
              </a>
            </div>

            <div className="landing-hero-meta">
              <span className="landing-hero-meta-item">
                <CheckCircle2 size={15} style={{ color: 'var(--color-accent)' }} />
                Built for clinics of any size
              </span>
              <span className="landing-hero-meta-item">
                <CheckCircle2 size={15} style={{ color: 'var(--color-accent)' }} />
                Instant branded PDF exports
              </span>
              <span className="landing-hero-meta-item">
                <CheckCircle2 size={15} style={{ color: 'var(--color-accent)' }} />
                Permission-based staff access
              </span>
            </div>
          </div>

          {/* Clinic Workspace Preview */}
          <div className="landing-preview-card" aria-label="Clinic workspace overview">
            <div className="landing-preview-bar">
              <div className="landing-preview-dots">
                <span />
                <span />
                <span />
              </div>
              <div className="landing-preview-url">Adixon Clinic OS</div>
            </div>

            <div className="landing-preview-body">
              <div className="landing-preview-stats">
                <div className="landing-preview-stat">
                  <div className="landing-preview-stat-label">Designed For</div>
                  <div className="landing-preview-stat-value">
                    <Hospital size={16} style={{ color: 'var(--color-primary)' }} />
                    Any Clinic
                  </div>
                </div>
                <div className="landing-preview-stat">
                  <div className="landing-preview-stat-label">Clinic Data</div>
                  <div className="landing-preview-stat-value">
                    <ShieldCheck size={16} style={{ color: 'var(--color-accent)' }} />
                    Private &amp; Scoped
                  </div>
                </div>
              </div>

              <div className="landing-preview-route-list">
                {WORKSPACE_HIGHLIGHTS.map((item) => (
                  <div key={item.title} className="landing-preview-item">
                    <div className="landing-preview-route-left">
                      <div
                        className="landing-preview-icon"
                        style={{ background: item.bg }}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <div className="landing-preview-route-title">{item.title}</div>
                        <div className="landing-preview-route-meta">{item.meta}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="landing-section landing-section-alt">
        <div className="landing-container">
          <div className="landing-section-head">
            <div className="landing-eyebrow">Clinic Toolkit</div>
            <h2 className="landing-section-title">Everything your clinic needs to run smoothly</h2>
            <p className="landing-section-subtitle">
              From patient registration to printed prescriptions, replace scattered registers and tools with one unified clinic OS.
            </p>
          </div>

          <div className="landing-features-grid">
            {CLINICAL_FEATURES.map((feature) => (
              <div key={feature.title} className="landing-feature-card">
                <div className="landing-feature-icon">{feature.icon}</div>
                <h3 className="landing-feature-title">{feature.title}</h3>
                <p className="landing-feature-desc">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="workflow" className="landing-section">
        <div className="landing-container">
          <div className="landing-section-head">
            <div className="landing-eyebrow">Simple Workflow</div>
            <h2 className="landing-section-title">Designed so any clinic can get started fast</h2>
            <p className="landing-section-subtitle">
              Clean daily workflows built for doctors, receptionists, and clinic staff — no steep learning curve.
            </p>
          </div>

          <div className="landing-steps-grid">
            {WORKFLOW_STEPS.map((item) => (
              <article key={item.step} className="landing-step-card">
                <div className="landing-step-number">{item.step}</div>
                <h3 className="landing-step-title">{item.title}</h3>
                <p className="landing-step-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Privacy Section */}
      <section id="security" className="landing-section landing-section-alt">
        <div className="landing-container">
          <div className="landing-section-head">
            <div className="landing-eyebrow">Built for Trust</div>
            <h2 className="landing-section-title">Private, organized, and ready for your team</h2>
            <p className="landing-section-subtitle">
              Keep patient details secure while giving doctors and staff fast access to the tools they use every day.
            </p>
          </div>

          <div className="landing-security-grid">
            {SECURITY_PILLARS.map((item) => (
              <div key={item.title} className="landing-security-item">
                <div className="landing-security-item-title">
                  {item.icon}
                  <span>{item.title}</span>
                </div>
                <p className="landing-security-item-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="landing-section">
        <div className="landing-container">
          <div className="landing-cta-box">
            <div>
              <h2 className="landing-cta-title">Ready to manage your clinic with Adixon?</h2>
              <p className="landing-cta-subtitle">
                Open your clinic workspace to manage patients, appointments, digital prescriptions, medicines, and staff.
              </p>
            </div>
            <div className="landing-cta-actions">
              <Link to="/doctor" className="landing-btn-lg landing-btn-doctor">
                {isDoctorOrStaff ? 'Go to Dashboard' : 'Open Doctor Portal'}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <div>
            &copy; {new Date().getFullYear()} Adixon Clinic OS &middot; Operated by SignumCode. All rights reserved.
          </div>
          <div className="landing-footer-links">
            <Link to="/doctor">Doctor Portal</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            <a href="mailto:adixonclinicos@gmail.com">adixonclinicos@gmail.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
