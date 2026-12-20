import React from 'react';
import { Link } from 'react-router-dom';
import {
  Stethoscope,
  ShieldCheck,
  ArrowRight,
  Users,
  CalendarDays,
  FileSpreadsheet,
  Pill,
  FileBadge,
  FileText,
  Lock,
  Activity,
  Database,
  CheckCircle2,
  Sun,
  Moon,
  ChevronRight,
  Hospital,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './LandingPage.css';

const CLINICAL_FEATURES = [
  {
    icon: <Users size={20} />,
    title: 'Patients & EHR',
    description: 'Centralized patient profiles, medical history, allergies, and visit records scoped cleanly to each clinic.',
  },
  {
    icon: <CalendarDays size={20} />,
    title: 'Appointments & Scheduling',
    description: 'Real-time appointment booking, daily queues, status tracking, and doctor-level schedule visibility.',
  },
  {
    icon: <FileSpreadsheet size={20} />,
    title: 'Digital Prescriptions',
    description: 'Create structured prescriptions with custom templates and export print-ready branded PDFs instantly.',
  },
  {
    icon: <Pill size={20} />,
    title: 'Medicines & Inventory',
    description: 'Manage clinic-scoped medicine catalogs, autocomplete entries, and bulk spreadsheet imports.',
  },
  {
    icon: <FileBadge size={20} />,
    title: 'Certificates & Consents',
    description: 'Generate medical certificates, patient instruction sheets, and consent forms with PDF preview.',
  },
  {
    icon: <FileText size={20} />,
    title: 'PDF Template Studio',
    description: 'Customize clinical document layouts and branding with reusable templates tailored per clinic.',
  },
];

const SECURITY_PILLARS = [
  {
    icon: <Lock size={16} style={{ color: 'var(--color-primary)' }} />,
    title: 'Role-Based Access',
    description: 'Granular separation between Master Admins, Primary Doctors, and permission-scoped Clinic Staff.',
  },
  {
    icon: <Hospital size={16} style={{ color: 'var(--color-accent)' }} />,
    title: 'Multi-Tenant Isolation',
    description: 'Dedicated clinic workspaces keep patient data, stock, and templates strictly separated by facility.',
  },
  {
    icon: <ShieldCheck size={16} style={{ color: '#4f46e5' }} />,
    title: 'Verified Sessions',
    description: 'Firebase authentication backed by live session verification and instant revocation controls.',
  },
  {
    icon: <Activity size={16} style={{ color: 'var(--color-warning)' }} />,
    title: 'Audit & Observability',
    description: 'Track platform activity, security events, and per-clinic storage utilization from one console.',
  },
];

export default function LandingPage() {
  const { user, theme, toggleTheme } = useAuth();

  const isDoctorOrStaff = user && user.role !== 'admin';
  const isAdminUser = user && user.role === 'admin';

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
            <a href="#portals" className="landing-nav-link">Portals</a>
            <a href="#features" className="landing-nav-link">Features</a>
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
              to="/admin"
              className="btn btn-secondary landing-hide-mobile"
              style={{ fontSize: '13px', padding: '8px 14px', textDecoration: 'none', gap: '6px' }}
            >
              <ShieldCheck size={14} />
              Admin Portal
            </Link>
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
              Unified Healthcare Operations Platform
            </div>

            <h1 className="landing-hero-title">
              Run your clinic with{' '}
              <span className="landing-hero-accent">precision, speed, and control.</span>
            </h1>

            <p className="landing-hero-subtitle">
              Adixon Clinic OS brings patient EHR, appointments, digital prescriptions, PDF templates,
              and multi-tenant platform governance together under one secure workspace.
            </p>

            <div className="landing-hero-cta">
              <Link to="/doctor" className="landing-btn-lg landing-btn-doctor">
                <Stethoscope size={18} />
                {isDoctorOrStaff ? 'Go to Doctor Dashboard' : 'Open Doctor Portal'}
                <ArrowRight size={16} />
              </Link>
              <Link to="/admin" className="landing-btn-lg landing-btn-admin">
                <ShieldCheck size={18} />
                {isAdminUser ? 'Go to Admin Console' : 'Admin Portal'}
              </Link>
            </div>

            <div className="landing-hero-meta">
              <span className="landing-hero-meta-item">
                <CheckCircle2 size={15} style={{ color: 'var(--color-accent)' }} />
                Dedicated Doctor &amp; Admin portals
              </span>
              <span className="landing-hero-meta-item">
                <CheckCircle2 size={15} style={{ color: 'var(--color-accent)' }} />
                Multi-tenant clinic isolation
              </span>
              <span className="landing-hero-meta-item">
                <CheckCircle2 size={15} style={{ color: 'var(--color-accent)' }} />
                Instant branded PDF exports
              </span>
            </div>
          </div>

          {/* Interactive Portal Switcher Preview */}
          <div className="landing-preview-card" aria-label="Portal overview">
            <div className="landing-preview-bar">
              <div className="landing-preview-dots">
                <span />
                <span />
                <span />
              </div>
              <div className="landing-preview-url">adixon-clinic-os</div>
            </div>

            <div className="landing-preview-body">
              <div className="landing-preview-stats">
                <div className="landing-preview-stat">
                  <div className="landing-preview-stat-label">Clinical Modules</div>
                  <div className="landing-preview-stat-value">
                    <Database size={16} style={{ color: 'var(--color-primary)' }} />
                    EHR &amp; Rx Suite
                  </div>
                </div>
                <div className="landing-preview-stat">
                  <div className="landing-preview-stat-label">Access Model</div>
                  <div className="landing-preview-stat-value">
                    <Lock size={16} style={{ color: 'var(--color-accent)' }} />
                    Role-Scoped
                  </div>
                </div>
              </div>

              <div className="landing-preview-route-list">
                <Link to="/doctor" className="landing-preview-route">
                  <div className="landing-preview-route-left">
                    <div
                      className="landing-preview-icon"
                      style={{ background: 'rgba(13, 148, 136, 0.12)', color: '#0d9488' }}
                    >
                      <Stethoscope size={18} />
                    </div>
                    <div>
                      <div className="landing-preview-route-title">Doctor &amp; Clinic Portal</div>
                      <div className="landing-preview-route-path">/doctor</div>
                    </div>
                  </div>
                  <ChevronRight size={18} style={{ color: 'var(--color-text-tertiary)' }} />
                </Link>

                <Link to="/admin" className="landing-preview-route">
                  <div className="landing-preview-route-left">
                    <div
                      className="landing-preview-icon"
                      style={{ background: 'rgba(79, 70, 229, 0.12)', color: '#4f46e5' }}
                    >
                      <ShieldCheck size={18} />
                    </div>
                    <div>
                      <div className="landing-preview-route-title">Master Admin Portal</div>
                      <div className="landing-preview-route-path">/admin</div>
                    </div>
                  </div>
                  <ChevronRight size={18} style={{ color: 'var(--color-text-tertiary)' }} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Portals Section */}
      <section id="portals" className="landing-section landing-section-alt">
        <div className="landing-container">
          <div className="landing-section-head">
            <div className="landing-eyebrow">Choose Your Workspace</div>
            <h2 className="landing-section-title">Two focused portals. One connected platform.</h2>
            <p className="landing-section-subtitle">
              Clinical teams and platform administrators each get a streamlined workspace tailored to their daily responsibilities.
            </p>
          </div>

          <div className="landing-portals-grid">
            {/* Doctor / Clinic Portal Card */}
            <article className="landing-portal-card doctor">
              <div className="landing-portal-header">
                <div className="landing-portal-icon doctor">
                  <Stethoscope size={24} />
                </div>
                <span className="landing-portal-path">/doctor</span>
              </div>

              <h3 className="landing-portal-title">Doctor &amp; Clinic Portal</h3>
              <p className="landing-portal-desc">
                Built for doctors and clinic staff to handle day-to-day patient care, appointments, prescriptions, and clinical records.
              </p>

              <ul className="landing-portal-list">
                <li>
                  <CheckCircle2 size={16} style={{ color: '#0d9488' }} />
                  <span>Manage patient EHR profiles, history, and follow-ups</span>
                </li>
                <li>
                  <CheckCircle2 size={16} style={{ color: '#0d9488' }} />
                  <span>Book appointments and track today&apos;s consultation schedule</span>
                </li>
                <li>
                  <CheckCircle2 size={16} style={{ color: '#0d9488' }} />
                  <span>Issue prescriptions, certificates, instructions, and consent PDFs</span>
                </li>
                <li>
                  <CheckCircle2 size={16} style={{ color: '#0d9488' }} />
                  <span>Control staff access permissions and clinic branding settings</span>
                </li>
              </ul>

              <Link to="/doctor" className="landing-btn-lg landing-btn-doctor">
                {isDoctorOrStaff ? 'Continue to Doctor Portal' : 'Sign In as Doctor / Staff'}
                <ArrowRight size={16} />
              </Link>
            </article>

            {/* Admin Portal Card */}
            <article className="landing-portal-card admin">
              <div className="landing-portal-header">
                <div className="landing-portal-icon admin">
                  <ShieldCheck size={24} />
                </div>
                <span className="landing-portal-path">/admin</span>
              </div>

              <h3 className="landing-portal-title">Master Admin Portal</h3>
              <p className="landing-portal-desc">
                Command center for platform administrators overseeing multiple clinics, global analytics, security, and system governance.
              </p>

              <ul className="landing-portal-list">
                <li>
                  <CheckCircle2 size={16} style={{ color: '#4f46e5' }} />
                  <span>Onboard and inspect clinics with deep-dive tenant switching</span>
                </li>
                <li>
                  <CheckCircle2 size={16} style={{ color: '#4f46e5' }} />
                  <span>Monitor platform analytics and per-clinic storage usage</span>
                </li>
                <li>
                  <CheckCircle2 size={16} style={{ color: '#4f46e5' }} />
                  <span>Manage users, enabled modules, and role-based access control</span>
                </li>
                <li>
                  <CheckCircle2 size={16} style={{ color: '#4f46e5' }} />
                  <span>Review security posture, active sessions, and audit logs</span>
                </li>
              </ul>

              <Link to="/admin" className="landing-btn-lg landing-btn-admin-solid">
                {isAdminUser ? 'Continue to Admin Console' : 'Sign In as Administrator'}
                <ArrowRight size={16} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="landing-section">
        <div className="landing-container">
          <div className="landing-section-head">
            <div className="landing-eyebrow">Clinical Toolkit</div>
            <h2 className="landing-section-title">Everything a modern clinic needs every day</h2>
            <p className="landing-section-subtitle">
              Streamlined tools designed to reduce paperwork so practitioners can spend more time with patients.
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

      {/* Security Section */}
      <section id="security" className="landing-section landing-section-alt">
        <div className="landing-container">
          <div className="landing-section-head">
            <div className="landing-eyebrow">Security &amp; Governance</div>
            <h2 className="landing-section-title">Built with privacy and accountability first</h2>
            <p className="landing-section-subtitle">
              Clear portal boundaries, authenticated sessions, and auditable operations keep clinic data protected.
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
              <h2 className="landing-cta-title">Ready to open your workspace?</h2>
              <p className="landing-cta-subtitle">
                Access the Doctor &amp; Clinic Portal at <code>/doctor</code> or manage your organization from the Admin Portal at <code>/admin</code>.
              </p>
            </div>
            <div className="landing-cta-actions">
              <Link to="/doctor" className="landing-btn-lg landing-btn-doctor">
                Doctor Portal
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/admin"
                className="landing-btn-lg"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.24)',
                }}
              >
                Admin Portal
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
            <Link to="/admin">Admin Portal</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            <a href="mailto:adixonclinicos@gmail.com">adixonclinicos@gmail.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
