import React, { useState } from 'react';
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
  HeartPulse,
  Smile,
  Baby,
  Eye,
  Bone,
  Activity,
  ChevronDown,
  Menu,
  X,
  Mail,
  Palette,
  Upload,
  Send,
  Copy,
  Check,
  Building2,
  MapPin,
  Phone,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './LandingPage.css';

const STRIP_ITEMS = [
  { icon: <Users size={18} />, title: 'Paperless EHR', sub: 'Searchable patient history' },
  { icon: <CalendarDays size={18} />, title: 'Smart Scheduling', sub: 'Daily visit queues' },
  { icon: <Palette size={18} />, title: 'PDF Template Studio', sub: 'Your logo & branding' },
  { icon: <UserCheck size={18} />, title: 'Role-Based Staff', sub: 'Controlled clinic access' },
];

const SHOWCASE_TABS = [
  {
    id: 'patients',
    label: 'Patients & EHR',
    icon: <Users size={15} />,
    tag: 'Centralized Records',
    title: 'Find every patient profile, allergy, and history in seconds',
    description:
      'Replace paper folders with clean electronic patient profiles. Filter by demographics, blood group, or allergies and jump straight into past prescriptions and visits.',
    bullets: [
      'Complete patient profile with phone, age, gender, and address',
      'Highlight blood group and known allergies at a glance',
      'Fast search, sorting, and visit history timeline',
    ],
    mockTitle: 'Patient Directory',
    mockBadge: 'Live EHR',
    rows: [
      { initials: 'AS', name: 'Ananya Sharma', sub: '29 Yrs • Female • O+', chip: 'Follow-up', chipClass: 'teal' },
      { initials: 'RV', name: 'Rohan Verma', sub: '42 Yrs • Male • B+', chip: 'Penicillin Allergy', chipClass: 'rose' },
      { initials: 'MP', name: 'Meera Patel', sub: '34 Yrs • Female • A+', chip: 'New Patient', chipClass: 'blue' },
    ],
  },
  {
    id: 'appointments',
    label: 'Appointments',
    icon: <CalendarDays size={15} />,
    tag: 'Front-Desk Sync',
    title: 'Keep doctors and reception aligned on every time slot',
    description:
      'Schedule consultations in seconds, view today’s full queue, add visit notes, and keep patient flow smooth from check-in to checkout.',
    bullets: [
      'Instant booking with doctor and time slot selection',
      'Clear daily schedule cards and status indicators',
      'One-click navigation from appointment to patient EHR',
    ],
    mockTitle: "Today's Schedule",
    mockBadge: 'Clinic Queue',
    rows: [
      { initials: '10', name: '10:00 AM • General Consultation', sub: 'Assigned to Primary Doctor', chip: 'Confirmed', chipClass: 'teal' },
      { initials: '11', name: '11:15 AM • Post-Op Follow-Up', sub: 'Includes previous Rx notes', chip: 'Waiting', chipClass: 'amber' },
      { initials: '12', name: '12:30 PM • Routine Checkup', sub: 'New registration completed', chip: 'Scheduled', chipClass: 'blue' },
    ],
  },
  {
    id: 'prescriptions',
    label: 'Prescriptions',
    icon: <FileSpreadsheet size={15} />,
    tag: 'Branded Outputs',
    title: 'Create structured prescriptions and export crisp PDFs',
    description:
      'Save hours every day with reusable medicine, advice, and lab test templates. Preview and download print-ready PDFs branded with your clinic logo.',
    bullets: [
      'Smart medicine autocomplete from your clinic catalog',
      'Reusable prescription, advice, and lab templates',
      'Instant PDF preview with custom header & signature',
    ],
    mockTitle: 'Digital Prescription Builder',
    mockBadge: 'PDF Ready',
    rows: [
      { initials: 'Rx', name: 'Medication Table & Dosage', sub: 'Frequency, duration & timing notes', chip: 'Auto-filled', chipClass: 'teal' },
      { initials: 'Lb', name: 'Recommended Lab Tests', sub: 'Inserted from saved clinic templates', chip: 'Template', chipClass: 'blue' },
      { initials: 'PDF', name: 'Branded Print Export', sub: 'Logo, clinic hours & doctor signature', chip: 'Ready', chipClass: 'teal' },
    ],
  },
  {
    id: 'medicines',
    label: 'Medicines',
    icon: <Pill size={15} />,
    tag: 'Clinic Catalog',
    title: 'Manage your clinic medicine list with bulk Excel imports',
    description:
      'Keep your clinic’s preferred medicines, forms, and dosage options organized in one place — upload entire catalogs at once using spreadsheets.',
    bullets: [
      'Scoped catalog private to your clinic practice',
      'Bulk spreadsheet upload to save manual entry',
      'Quickly powers prescription autocomplete suggestions',
    ],
    mockTitle: 'Medicine Catalog',
    mockBadge: 'Bulk Upload',
    rows: [
      { initials: 'Tab', name: 'Clinic Formulary Entries', sub: 'Organized by type, strength & notes', chip: 'Searchable', chipClass: 'blue' },
      { initials: 'XLS', name: 'Excel Spreadsheet Import', sub: 'Upload and sync lists in one step', chip: 'Supported', chipClass: 'teal' },
      { initials: 'Rx', name: 'Prescription Autocomplete', sub: 'Faster drafting during consultations', chip: 'Connected', chipClass: 'teal' },
    ],
  },
  {
    id: 'documents',
    label: 'PDF Studio',
    icon: <FileBadge size={15} />,
    tag: 'Documents & Branding',
    title: 'Generate certificates, instructions, and consent forms',
    description:
      'Standardize every patient document your clinic issues — medical certificates, recovery guides, and legal consents — all formatted cleanly.',
    bullets: [
      'Medical & fitness certificates with instant PDF download',
      'Post-visit instruction sheets patients can take home',
      'Customizable clinic logo, headers, and consent layouts',
    ],
    mockTitle: 'Clinical Documents Suite',
    mockBadge: 'Custom Brand',
    rows: [
      { initials: 'MC', name: 'Medical Certificates', sub: 'Sick leave & fitness certificates', chip: 'PDF Export', chipClass: 'teal' },
      { initials: 'PI', name: 'Patient Instructions', sub: 'Reusable after-care guidelines', chip: 'Template', chipClass: 'blue' },
      { initials: 'CF', name: 'Consent Forms', sub: 'Clean, structured clinic agreements', chip: 'Printable', chipClass: 'amber' },
    ],
  },
];

const SPECIALTIES = [
  { icon: <Stethoscope size={18} />, title: 'General Practice', desc: 'Fast OPD visits, history & follow-ups.' },
  { icon: <Smile size={18} />, title: 'Dental Clinics', desc: 'Treatment notes, consents & Rx PDFs.' },
  { icon: <Baby size={18} />, title: 'Pediatrics', desc: 'Age-based records & parent instructions.' },
  { icon: <Sparkles size={18} />, title: 'Dermatology', desc: 'Custom advice templates & care plans.' },
  { icon: <HeartPulse size={18} />, title: 'Cardiology', desc: 'Detailed EHR & ongoing prescriptions.' },
  { icon: <Eye size={18} />, title: 'Eye & ENT', desc: 'Quick appointments & clean reports.' },
  { icon: <Bone size={18} />, title: 'Physiotherapy', desc: 'Scheduled sessions & recovery guides.' },
  { icon: <Activity size={18} />, title: 'Multi-Specialty', desc: 'Doctors & staff collaborating together.' },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Set up your clinic',
    description:
      'Add your clinic profile, logo, visiting hours, and document preferences, then invite doctors and reception staff with tailored access.',
  },
  {
    step: '02',
    title: 'Manage patients & schedule',
    description:
      'Register patients once, track allergies and history, and coordinate daily appointments smoothly across your front desk and doctors.',
  },
  {
    step: '03',
    title: 'Prescribe & export documents',
    description:
      'Draft prescriptions, certificates, instructions, and consent forms using reusable templates and generate branded PDFs instantly.',
  },
];

const SECURITY_PILLARS = [
  {
    icon: <Hospital size={18} style={{ color: 'var(--color-primary)' }} />,
    title: 'Isolated Workspaces',
    description: 'Each clinic’s patient records, medicines, and templates stay strictly separated inside its own workspace.',
  },
  {
    icon: <UserCheck size={18} style={{ color: '#0d9488' }} />,
    title: 'Granular Permissions',
    description: 'Assign staff access only to the modules they need — patients, scheduling, prescriptions, or medicines.',
  },
  {
    icon: <Lock size={18} style={{ color: 'var(--color-accent)' }} />,
    title: 'Protected Authentication',
    description: 'Verified sign-in with email/password, Google Sign-In, OTP recovery, and active session protection.',
  },
  {
    icon: <Sun size={18} style={{ color: 'var(--color-warning)' }} />,
    title: 'Light & Dark Ready',
    description: 'Clean, responsive layout built to stay comfortable during long clinic shifts on laptops and tablets.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Can any clinic use Adixon Clinic OS?',
    a: 'Yes. Adixon Clinic OS is designed for solo practitioners, dental practices, specialty clinics, and multi-doctor outpatient centers to manage patients, appointments, prescriptions, and documents in one place.',
  },
  {
    q: 'Can I customize prescriptions and certificates with my clinic logo?',
    a: 'Yes. Using the built-in PDF Template Studio and Clinic Settings, you can configure your clinic logo, visiting hours, and header branding so every exported prescription, certificate, and consent PDF looks professional.',
  },
  {
    q: 'Can receptionists or clinic staff have limited access?',
    a: 'Yes. Doctors can manage clinic staff accounts and enable only the specific modules each staff member needs — such as patient registration, appointments, or medicine lists.',
  },
  {
    q: 'Can we import our existing medicine list?',
    a: 'Yes. Adixon Clinic OS supports bulk Excel/spreadsheet uploads so you can bring your clinic’s medicine catalog in quickly and use it immediately for prescription autocomplete.',
  },
  {
    q: 'Does it work on mobile phones and tablets?',
    a: 'Yes. The entire workspace is responsive and supports both light and dark modes, making it easy for doctors and staff to review schedules or patient details across devices.',
  },
];

const INITIAL_REGISTER_FORM = {
  clinicName: '',
  doctorName: '',
  specialty: 'General Practice',
  phone: '',
  email: '',
  city: '',
  notes: '',
};

export default function LandingPage() {
  const { theme, toggleTheme } = useAuth();

  const [activeTabId, setActiveTabId] = useState(SHOWCASE_TABS[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [formData, setFormData] = useState(INITIAL_REGISTER_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeTab = SHOWCASE_TABS.find((t) => t.id === activeTabId) || SHOWCASE_TABS[0];

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildRegistrationSummary = () => {
    return [
      'Clinic Registration Request — Adixon Clinic OS',
      '',
      `Clinic Name: ${formData.clinicName}`,
      `Doctor / Owner Name: ${formData.doctorName}`,
      `Specialty: ${formData.specialty}`,
      `Phone / WhatsApp: ${formData.phone}`,
      `Email: ${formData.email}`,
      `City: ${formData.city || 'Not specified'}`,
      `Notes: ${formData.notes || 'None'}`,
    ].join('\n');
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Register Clinic: ${formData.clinicName}`);
    const body = encodeURIComponent(buildRegistrationSummary());
    window.location.href = `mailto:adixonclinicos@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleCopyDetails = async () => {
    try {
      await navigator.clipboard.writeText(buildRegistrationSummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="landing-page">
      {/* Sticky Glass Navbar */}
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <Link to="/" className="landing-brand" onClick={closeMobileMenu}>
            <img src="/adixon-logo.png" alt="Adixon Clinic OS" />
            <span className="landing-brand-tag">Clinic OS</span>
          </Link>

          <nav className="landing-nav-links" aria-label="Main navigation">
            <a href="#showcase" className="landing-nav-link">Overview</a>
            <a href="#features" className="landing-nav-link">Features</a>
            <a href="#specialties" className="landing-nav-link">Specialties</a>
            <a href="#workflow" className="landing-nav-link">How It Works</a>
            <a href="#faq" className="landing-nav-link">FAQ</a>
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
            <a href="#register" className="landing-nav-cta">
              <Building2 size={15} />
              Register Your Clinic
            </a>
            <button
              type="button"
              className="landing-mobile-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer */}
        <div className={`landing-mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#showcase" className="landing-mobile-link" onClick={closeMobileMenu}>Overview</a>
          <a href="#features" className="landing-mobile-link" onClick={closeMobileMenu}>Features</a>
          <a href="#specialties" className="landing-mobile-link" onClick={closeMobileMenu}>Specialties</a>
          <a href="#workflow" className="landing-mobile-link" onClick={closeMobileMenu}>How It Works</a>
          <a href="#security" className="landing-mobile-link" onClick={closeMobileMenu}>Security</a>
          <a href="#faq" className="landing-mobile-link" onClick={closeMobileMenu}>FAQ</a>
          <Link to="/privacy-policy" className="landing-mobile-link" onClick={closeMobileMenu}>Privacy Policy</Link>
          <a
            href="#register"
            className="landing-btn-lg landing-btn-doctor"
            style={{ width: '100%', marginTop: '8px' }}
            onClick={closeMobileMenu}
          >
            <Building2 size={17} />
            Register Your Clinic
            <ArrowRight size={15} />
          </a>
        </div>
      </header>

      {/* 1. Hero Section */}
      <section className="landing-hero">
        <div className="landing-hero-bg" aria-hidden="true" />
        <div className="landing-hero-grid-pattern" aria-hidden="true" />

        <div className="landing-hero-grid">
          <div>
            <div className="landing-hero-badge">
              <span className="landing-hero-badge-dot" />
              All-in-One Operating System for Clinics
            </div>

            <h1 className="landing-hero-title">
              Modern care starts with an{' '}
              <span className="landing-hero-accent">effortless clinic OS.</span>
            </h1>

            <p className="landing-hero-subtitle">
              Adixon Clinic OS gives any clinic one clean workspace to manage patients, appointments,
              digital prescriptions, medicines, branded PDFs, and staff — without the paperwork clutter.
            </p>

            <div className="landing-hero-cta">
              <a href="#register" className="landing-btn-lg landing-btn-doctor">
                <Building2 size={18} />
                Register Your Clinic
                <ArrowRight size={16} />
              </a>
              <a href="#showcase" className="landing-btn-lg landing-btn-secondary">
                Explore Workspace
              </a>
            </div>

            <div className="landing-hero-meta">
              <span className="landing-hero-meta-item">
                <CheckCircle2 size={15} style={{ color: '#0d9488' }} />
                Built for any clinic size
              </span>
              <span className="landing-hero-meta-item">
                <CheckCircle2 size={15} style={{ color: '#0d9488' }} />
                Instant branded PDF exports
              </span>
              <span className="landing-hero-meta-item">
                <CheckCircle2 size={15} style={{ color: '#0d9488' }} />
                Staff permission controls
              </span>
            </div>
          </div>

          {/* Stylish Preview Mockup */}
          <div className="landing-hero-visual">
            <div className="landing-float-badge landing-float-top">
              <FileSpreadsheet size={15} style={{ color: '#0d9488' }} />
              <span>Branded Rx PDF Ready</span>
            </div>

            <div className="landing-preview-card" aria-label="Clinic OS workspace preview">
              <div className="landing-preview-bar">
                <div className="landing-preview-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="landing-preview-url">Adixon Clinic OS</div>
                <div className="landing-preview-status">
                  <CheckCircle2 size={12} />
                  Synced
                </div>
              </div>

              <div className="landing-preview-body">
                <div className="landing-preview-stats">
                  <div className="landing-preview-stat">
                    <div className="landing-preview-stat-label">Workspace Scope</div>
                    <div className="landing-preview-stat-value">
                      <Hospital size={16} style={{ color: 'var(--color-primary)' }} />
                      Any Clinic
                    </div>
                  </div>
                  <div className="landing-preview-stat">
                    <div className="landing-preview-stat-label">Records &amp; Data</div>
                    <div className="landing-preview-stat-value">
                      <ShieldCheck size={16} style={{ color: '#0d9488' }} />
                      Private &amp; Scoped
                    </div>
                  </div>
                </div>

                <div className="landing-preview-route-list">
                  <div className="landing-preview-item">
                    <div className="landing-preview-route-left">
                      <div className="landing-preview-icon" style={{ background: 'rgba(13, 148, 136, 0.12)', color: '#0d9488' }}>
                        <Users size={17} />
                      </div>
                      <div>
                        <div className="landing-preview-route-title">Patient Directory &amp; EHR</div>
                        <div className="landing-preview-route-meta">Allergies, history &amp; visit logs</div>
                      </div>
                    </div>
                    <span className="landing-preview-pill">EHR</span>
                  </div>

                  <div className="landing-preview-item">
                    <div className="landing-preview-route-left">
                      <div className="landing-preview-icon" style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
                        <CalendarDays size={17} />
                      </div>
                      <div>
                        <div className="landing-preview-route-title">Appointments &amp; Queue</div>
                        <div className="landing-preview-route-meta">Real-time consultation schedule</div>
                      </div>
                    </div>
                    <span className="landing-preview-pill">Live</span>
                  </div>

                  <div className="landing-preview-item">
                    <div className="landing-preview-route-left">
                      <div className="landing-preview-icon" style={{ background: 'var(--color-warning-light)', color: 'var(--color-warning)' }}>
                        <ClipboardCheck size={17} />
                      </div>
                      <div>
                        <div className="landing-preview-route-title">Prescriptions &amp; Documents</div>
                        <div className="landing-preview-route-meta">Rx, certificates, consents &amp; PDFs</div>
                      </div>
                    </div>
                    <span className="landing-preview-pill">PDF</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="landing-float-badge landing-float-bottom">
              <ShieldCheck size={15} style={{ color: 'var(--color-primary)' }} />
              <span>Private Clinic Workspace</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Value Highlights Strip */}
      <div className="landing-strip-band landing-section-tight">
        <div className="landing-container">
          <div className="landing-strip-grid">
            {STRIP_ITEMS.map((item) => (
              <div key={item.title} className="landing-strip-item">
                <div className="landing-strip-icon">{item.icon}</div>
                <div>
                  <div className="landing-strip-title">{item.title}</div>
                  <div className="landing-strip-sub">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Interactive Product Showcase */}
      <section id="showcase" className="landing-section">
        <div className="landing-container">
          <div className="landing-section-head">
            <div className="landing-eyebrow">Interactive Preview</div>
            <h2 className="landing-section-title">See how your clinic works inside Adixon</h2>
            <p className="landing-section-subtitle">
              Switch between core modules to preview how doctors and staff handle everyday patient care effortlessly.
            </p>
          </div>

          <div className="landing-showcase-tabs" role="tablist" aria-label="Clinic OS modules">
            {SHOWCASE_TABS.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`landing-showcase-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveTabId(tab.id)}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="landing-showcase-frame" role="tabpanel">
            <div>
              <div className="landing-showcase-copy-tag">
                {activeTab.icon}
                <span>{activeTab.tag}</span>
              </div>
              <h3 className="landing-showcase-title">{activeTab.title}</h3>
              <p className="landing-showcase-desc">{activeTab.description}</p>
              <ul className="landing-showcase-bullets">
                {activeTab.bullets.map((bullet) => (
                  <li key={bullet}>
                    <CheckCircle2 size={16} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <a href="#register" className="landing-btn-lg landing-btn-doctor">
                Register Your Clinic
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="landing-mock-window">
              <div className="landing-mock-header">
                <div className="landing-mock-title">
                  {activeTab.icon}
                  <span>{activeTab.mockTitle}</span>
                </div>
                <span className="landing-mock-badge">{activeTab.mockBadge}</span>
              </div>
              <div className="landing-mock-rows">
                {activeTab.rows.map((row) => (
                  <div key={row.name} className="landing-mock-row">
                    <div className="landing-mock-row-main">
                      <div className="landing-mock-avatar">{row.initials}</div>
                      <div style={{ minWidth: 0 }}>
                        <div className="landing-mock-row-name">{row.name}</div>
                        <div className="landing-mock-row-sub">{row.sub}</div>
                      </div>
                    </div>
                    <span className={`landing-mock-chip ${row.chipClass}`}>{row.chip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bento Features Grid */}
      <section id="features" className="landing-section landing-section-alt">
        <div className="landing-container">
          <div className="landing-section-head">
            <div className="landing-eyebrow">Complete Toolkit</div>
            <h2 className="landing-section-title">Everything a modern clinic needs under one roof</h2>
            <p className="landing-section-subtitle">
              Replace scattered spreadsheets, paper pads, and disconnected apps with one cohesive operating system.
            </p>
          </div>

          <div className="landing-bento-grid">
            <article className="landing-feature-card featured">
              <div className="landing-feature-icon teal">
                <Users size={22} />
              </div>
              <h3 className="landing-feature-title">Patients &amp; Complete Electronic Health Records</h3>
              <p className="landing-feature-desc">
                Store every patient’s demographics, blood group, allergy alerts, medical notes, and visit timeline in a fast, searchable directory designed for daily OPD speed.
              </p>
              <div className="landing-feature-tags">
                <span className="landing-feature-tag">Search &amp; Filters</span>
                <span className="landing-feature-tag">Allergy Alerts</span>
                <span className="landing-feature-tag">Visit History</span>
                <span className="landing-feature-tag">Quick Registration</span>
              </div>
            </article>

            <article className="landing-feature-card">
              <div className="landing-feature-icon">
                <CalendarDays size={22} />
              </div>
              <h3 className="landing-feature-title">Appointments &amp; Scheduling</h3>
              <p className="landing-feature-desc">
                Book consultations, manage daily queues, and track follow-ups with clear status updates across your entire clinic team.
              </p>
            </article>

            <article className="landing-feature-card">
              <div className="landing-feature-icon teal">
                <FileSpreadsheet size={22} />
              </div>
              <h3 className="landing-feature-title">Digital Prescriptions</h3>
              <p className="landing-feature-desc">
                Write prescriptions rapidly with smart autocomplete and reusable advice, lab test, and medication templates.
              </p>
            </article>

            <article className="landing-feature-card">
              <div className="landing-feature-icon">
                <Upload size={22} />
              </div>
              <h3 className="landing-feature-title">Medicines &amp; Bulk Upload</h3>
              <p className="landing-feature-desc">
                Maintain your own clinic medicine catalog and import hundreds of entries quickly via Excel spreadsheet uploads.
              </p>
            </article>

            <article className="landing-feature-card">
              <div className="landing-feature-icon teal">
                <FileBadge size={22} />
              </div>
              <h3 className="landing-feature-title">Certificates &amp; Consents</h3>
              <p className="landing-feature-desc">
                Issue medical certificates, fitness notes, recovery instructions, and consent forms with instant preview and PDF export.
              </p>
            </article>

            <article className="landing-feature-card featured">
              <div className="landing-feature-icon">
                <FileText size={22} />
              </div>
              <h3 className="landing-feature-title">PDF Template Studio &amp; Clinic Branding</h3>
              <p className="landing-feature-desc">
                Personalize every document with your clinic logo, header styling, visiting hours, and doctor signature so every printed PDF looks consistent and trustworthy.
              </p>
              <div className="landing-feature-tags">
                <span className="landing-feature-tag">Custom Logo</span>
                <span className="landing-feature-tag">Reusable Templates</span>
                <span className="landing-feature-tag">Live Preview</span>
                <span className="landing-feature-tag">Print-Ready PDFs</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Built for Any Clinic / Specialties */}
      <section id="specialties" className="landing-section">
        <div className="landing-container">
          <div className="landing-section-head">
            <div className="landing-eyebrow">Built for Any Practice</div>
            <h2 className="landing-section-title">Flexible enough for every specialty and clinic size</h2>
            <p className="landing-section-subtitle">
              Whether you run a single-doctor consultation room or a busy multi-specialty clinic, Adixon adapts to your workflow.
            </p>
          </div>

          <div className="landing-specialties-grid">
            {SPECIALTIES.map((spec) => (
              <div key={spec.title} className="landing-specialty-card">
                <div className="landing-specialty-icon">{spec.icon}</div>
                <h3 className="landing-specialty-title">{spec.title}</h3>
                <p className="landing-specialty-desc">{spec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Doctors & Staff Collaboration */}
      <section className="landing-section landing-section-alt">
        <div className="landing-container">
          <div className="landing-section-head">
            <div className="landing-eyebrow">Team Collaboration</div>
            <h2 className="landing-section-title">Doctors and staff working smoothly in sync</h2>
            <p className="landing-section-subtitle">
              Give every team member the right tools without exposing settings they do not need.
            </p>
          </div>

          <div className="landing-roles-grid">
            <article className="landing-role-card primary">
              <div className="landing-role-header">
                <div className="landing-role-icon doctor">
                  <Stethoscope size={24} />
                </div>
                <div>
                  <h3 className="landing-role-title">Primary Doctors</h3>
                  <div className="landing-role-sub">Full clinical &amp; clinic control</div>
                </div>
              </div>
              <ul className="landing-role-list">
                <li><CheckCircle2 size={16} style={{ color: '#0d9488' }} /><span>View and manage complete patient EHR, history, and follow-ups</span></li>
                <li><CheckCircle2 size={16} style={{ color: '#0d9488' }} /><span>Issue prescriptions, certificates, instruction sheets, and consents</span></li>
                <li><CheckCircle2 size={16} style={{ color: '#0d9488' }} /><span>Customize clinic branding, logo, and reusable PDF templates</span></li>
                <li><CheckCircle2 size={16} style={{ color: '#0d9488' }} /><span>Invite clinic staff and manage their module permissions</span></li>
              </ul>
            </article>

            <article className="landing-role-card">
              <div className="landing-role-header">
                <div className="landing-role-icon staff">
                  <UserCheck size={24} />
                </div>
                <div>
                  <h3 className="landing-role-title">Clinic Staff &amp; Reception</h3>
                  <div className="landing-role-sub">Permission-scoped daily operations</div>
                </div>
              </div>
              <ul className="landing-role-list">
                <li><CheckCircle2 size={16} style={{ color: 'var(--color-primary)' }} /><span>Register new patients and update contact details quickly</span></li>
                <li><CheckCircle2 size={16} style={{ color: 'var(--color-primary)' }} /><span>Schedule appointments and coordinate the daily waiting queue</span></li>
                <li><CheckCircle2 size={16} style={{ color: 'var(--color-primary)' }} /><span>Access medicine stock and assigned document workflows</span></li>
                <li><CheckCircle2 size={16} style={{ color: 'var(--color-primary)' }} /><span>Clean interface showing only the modules granted to them</span></li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 7. How It Works */}
      <section id="workflow" className="landing-section">
        <div className="landing-container">
          <div className="landing-section-head">
            <div className="landing-eyebrow">Simple Onboarding</div>
            <h2 className="landing-section-title">Three simple steps to run your clinic digitally</h2>
            <p className="landing-section-subtitle">
              Designed to be intuitive from day one for both doctors and front-desk staff.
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

      {/* 8. Security & Design Trust */}
      <section id="security" className="landing-section landing-section-alt">
        <div className="landing-container">
          <div className="landing-section-head">
            <div className="landing-eyebrow">Privacy &amp; Reliability</div>
            <h2 className="landing-section-title">Built to protect patient data and move fast</h2>
            <p className="landing-section-subtitle">
              Practical safeguards and thoughtful design keep your clinic running reliably every day.
            </p>
          </div>

          <div className="landing-security-grid">
            {SECURITY_PILLARS.map((item) => (
              <div key={item.title} className="landing-security-item">
                <div className="landing-security-icon">{item.icon}</div>
                <h3 className="landing-security-item-title">{item.title}</h3>
                <p className="landing-security-item-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Register Your Clinic Section */}
      <section id="register" className="landing-section">
        <div className="landing-container">
          <div className="landing-register-card">
            <div className="landing-register-info">
              <div className="landing-eyebrow">Get Started</div>
              <h2 className="landing-register-title">Register your clinic with Adixon Clinic OS</h2>
              <p className="landing-register-desc">
                Share a few basic details about your practice. Our onboarding team will set up your private clinic workspace and send your login instructions.
              </p>

              <ul className="landing-register-perks">
                <li>
                  <CheckCircle2 size={17} style={{ color: '#0d9488' }} />
                  <span>Private workspace scoped solely to your clinic and staff</span>
                </li>
                <li>
                  <CheckCircle2 size={17} style={{ color: '#0d9488' }} />
                  <span>Branded prescriptions, certificates, and consent PDFs</span>
                </li>
                <li>
                  <CheckCircle2 size={17} style={{ color: '#0d9488' }} />
                  <span>Guided setup for doctors, reception, and medicine catalog</span>
                </li>
              </ul>

              <div className="landing-register-contact">
                <Mail size={16} style={{ color: 'var(--color-primary)' }} />
                <span>Direct inquiries: </span>
                <a href="mailto:adixonclinicos@gmail.com">adixonclinicos@gmail.com</a>
              </div>
            </div>

            <div className="landing-register-form-wrap">
              {submitted ? (
                <div className="landing-register-success">
                  <div className="landing-register-success-icon">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3>Registration request prepared</h3>
                  <p>
                    Your email client has been opened with your details addressed to <strong>adixonclinicos@gmail.com</strong>. If it didn&apos;t open automatically, copy your details and send them directly.
                  </p>
                  <div className="landing-register-success-actions">
                    <button
                      type="button"
                      className="landing-btn-lg landing-btn-doctor"
                      onClick={handleCopyDetails}
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                      {copied ? 'Details Copied' : 'Copy Details'}
                    </button>
                    <button
                      type="button"
                      className="landing-btn-lg landing-btn-secondary"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData(INITIAL_REGISTER_FORM);
                      }}
                    >
                      Edit / New Request
                    </button>
                  </div>
                </div>
              ) : (
                <form className="landing-register-form" onSubmit={handleRegisterSubmit}>
                  <div className="landing-form-row">
                    <div className="landing-field">
                      <label htmlFor="clinicName">
                        <Building2 size={13} />
                        Clinic Name *
                      </label>
                      <input
                        id="clinicName"
                        name="clinicName"
                        type="text"
                        required
                        placeholder="e.g. City Care Clinic"
                        value={formData.clinicName}
                        onChange={handleFieldChange}
                      />
                    </div>

                    <div className="landing-field">
                      <label htmlFor="doctorName">
                        <Stethoscope size={13} />
                        Doctor / Owner Name *
                      </label>
                      <input
                        id="doctorName"
                        name="doctorName"
                        type="text"
                        required
                        placeholder="e.g. Dr. Mehta"
                        value={formData.doctorName}
                        onChange={handleFieldChange}
                      />
                    </div>
                  </div>

                  <div className="landing-form-row">
                    <div className="landing-field">
                      <label htmlFor="specialty">
                        <HeartPulse size={13} />
                        Specialty
                      </label>
                      <select
                        id="specialty"
                        name="specialty"
                        value={formData.specialty}
                        onChange={handleFieldChange}
                      >
                        {SPECIALTIES.map((s) => (
                          <option key={s.title} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Other Specialty">Other Specialty</option>
                      </select>
                    </div>

                    <div className="landing-field">
                      <label htmlFor="city">
                        <MapPin size={13} />
                        City
                      </label>
                      <input
                        id="city"
                        name="city"
                        type="text"
                        placeholder="e.g. Bengaluru"
                        value={formData.city}
                        onChange={handleFieldChange}
                      />
                    </div>
                  </div>

                  <div className="landing-form-row">
                    <div className="landing-field">
                      <label htmlFor="phone">
                        <Phone size={13} />
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleFieldChange}
                      />
                    </div>

                    <div className="landing-field">
                      <label htmlFor="email">
                        <Mail size={13} />
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="doctor@yourclinic.com"
                        value={formData.email}
                        onChange={handleFieldChange}
                      />
                    </div>
                  </div>

                  <div className="landing-field">
                    <label htmlFor="notes">Additional Notes (Optional)</label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      placeholder="Number of doctors, staff, or any specific workflow requirements..."
                      value={formData.notes}
                      onChange={handleFieldChange}
                    />
                  </div>

                  <button type="submit" className="landing-btn-lg landing-btn-doctor" style={{ width: '100%' }}>
                    <Send size={16} />
                    Submit Clinic Registration
                  </button>
                  <p className="landing-form-note">
                    Submitting opens your email app pre-filled with these details to reach our onboarding team.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ Section */}
      <section id="faq" className="landing-section landing-section-alt">
        <div className="landing-container">
          <div className="landing-section-head">
            <div className="landing-eyebrow">FAQ</div>
            <h2 className="landing-section-title">Common questions from clinics</h2>
            <p className="landing-section-subtitle">
              Quick answers about setting up and using Adixon Clinic OS for your practice.
            </p>
          </div>

          <div className="landing-faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.q} className={`landing-faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="landing-faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown size={18} className="landing-faq-chevron" />
                  </button>
                  {isOpen && <div className="landing-faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Final CTA Banner */}
      <section className="landing-section">
        <div className="landing-container">
          <div className="landing-cta-box">
            <div className="landing-cta-content">
              <h2 className="landing-cta-title">Ready to streamline your clinic today?</h2>
              <p className="landing-cta-subtitle">
                Register your clinic to get a dedicated Adixon Clinic OS workspace for patients, appointments, digital prescriptions, medicines, and branded PDFs.
              </p>
            </div>
            <div className="landing-cta-actions">
              <a href="#register" className="landing-btn-lg landing-btn-doctor">
                <Building2 size={18} />
                Register Your Clinic
                <ArrowRight size={16} />
              </a>
              <a href="mailto:adixonclinicos@gmail.com" className="landing-btn-lg landing-btn-ghost-dark">
                <Mail size={16} />
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Multi-Column Footer */}
      <footer className="landing-footer">
        <div className="landing-footer-grid">
          <div>
            <Link to="/" className="landing-brand">
              <img src="/adixon-logo.png" alt="Adixon Clinic OS" />
              <span className="landing-brand-tag">Clinic OS</span>
            </Link>
            <p className="landing-footer-brand-desc">
              A modern operating system built for clinics to manage patients, appointments, digital prescriptions, medicines, and clinical documents in one secure place.
            </p>
          </div>

          <div>
            <div className="landing-footer-heading">Platform</div>
            <ul className="landing-footer-col-links">
              <li><a href="#showcase">Interactive Preview</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#specialties">Specialties</a></li>
              <li><a href="#workflow">How It Works</a></li>
            </ul>
          </div>

          <div>
            <div className="landing-footer-heading">Get Started</div>
            <ul className="landing-footer-col-links">
              <li><a href="#register">Register Your Clinic</a></li>
              <li><a href="#security">Security &amp; Privacy</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          <div>
            <div className="landing-footer-heading">Contact</div>
            <ul className="landing-footer-col-links">
              <li><a href="mailto:adixonclinicos@gmail.com">adixonclinicos@gmail.com</a></li>
            </ul>
          </div>
        </div>

        <div className="landing-footer-bottom">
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
          <div>Built for modern clinics everywhere.</div>
        </div>
      </footer>
    </div>
  );
}
