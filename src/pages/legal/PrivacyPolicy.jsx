import React, { useEffect } from 'react';
import LegalLayout from '../../components/legal/LegalLayout';

const PRIVACY_HIGHLIGHTS = [
  {
    label: 'Clinical Isolation',
    text: 'Patient and clinic records are logically scoped to each clinic workspace with role-based access controls.',
  },
  {
    label: 'No Data Selling',
    text: 'We never sell, rent, or trade clinic data, practitioner profiles, or patient health records to third parties.',
  },
  {
    label: 'Encrypted Transit',
    text: 'All communication between the mobile app, web portal, and backend APIs is protected over HTTPS/TLS.',
  },
];

const PRIVACY_SECTIONS = [
  {
    id: 'overview',
    title: 'Overview & Scope',
    content: (
      <>
        <p>
          Adixon Clinic OS (&ldquo;Adixon&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), operated by
          SignumCode, provides clinic operations, appointment scheduling, prescription generation, and medical record
          management software through our mobile application (<strong>Adixon Clinic OS</strong> for Android and iOS,
          package <code>com.adixon.clinicos</code>) and our web portal (<strong>Adixon Clinic Portal &amp; Admin Dashboard</strong>).
        </p>
        <p>
          This Privacy Policy explains how we collect, use, store, and protect information when clinics, doctors,
          authorized clinic staff, and administrators use Adixon.
        </p>
      </>
    ),
  },
  {
    id: 'information-collected',
    title: 'Information We Collect',
    content: (
      <>
        <p>Depending on how you use Adixon Clinic OS, we collect and process the following categories of data:</p>
        <ul>
          <li>
            <strong>Healthcare Provider &amp; Account Information:</strong> Full name, email address, phone number, role
            (such as doctor, clinic staff, or administrator), medical qualifications, medical registration number, and
            authentication credentials.
          </li>
          <li>
            <strong>Clinic Profile &amp; Branding Assets:</strong> Clinic name, tagline, contact email, phone number,
            website, physical address, operating days and visiting hours, clinic logo, official stamp, and doctor
            signature images used on generated clinical documents and PDFs.
          </li>
          <li>
            <strong>Patient &amp; Clinical Records Entered by Clinics:</strong> Patient full name, gender, date of
            birth, age, phone number, email address, blood group, allergies, medical notes, address, appointments,
            prescriptions, medicines, lab tests, medical certificates, instructions, and signed consent forms.
          </li>
          <li>
            <strong>Technical, Session &amp; Security Logs:</strong> Device and browser metadata, session identifiers,
            IP addresses, API request logs, and security audit logs used to protect accounts and enforce rate-limiting
            and firewall rules.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'device-permissions',
    title: 'Mobile App Permissions',
    content: (
      <>
        <p>
          The Adixon Clinic OS mobile app requests specific device permissions only to support clinical workflows. You
          can grant or revoke these permissions at any time in your device settings:
        </p>
        <ul>
          <li>
            <strong>Contacts (Optional):</strong> Used strictly when initiated by you to quickly import a patient&rsquo;s
            name and phone number from your device contacts when adding a patient record. We do not bulk-upload or share
            your address book.
          </li>
          <li>
            <strong>Camera &amp; Photo Library (Optional):</strong> Used to capture or select images for clinic logos,
            profile photos, doctor signatures, and clinic stamps.
          </li>
          <li>
            <strong>Storage &amp; File Sharing:</strong> Used to save, preview, print, and share generated PDF documents
            (such as prescriptions, certificates, and consent forms) with patients or printers.
          </li>
          <li>
            <strong>Push Notifications (Optional):</strong> Used to deliver clinic operational updates and appointment or
            account alerts.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How We Use Information',
    content: (
      <>
        <p>We process collected information strictly to operate, secure, and improve Adixon Clinic OS:</p>
        <ul>
          <li>Authenticate practitioners and staff via email/password, Google Sign-In, or one-time password (OTP) flows.</li>
          <li>Provide multi-tenant clinic workspaces for managing patients, appointments, medicines, labs, and templates.</li>
          <li>Generate branded PDF prescriptions, medical certificates, instructions, and patient consent records.</li>
          <li>Maintain audit trails, active session management, and security firewall monitoring.</li>
          <li>Send transactional emails (such as password reset OTPs) and essential service notifications.</li>
          <li>Diagnose crashes, verify app integrity, and improve performance and reliability.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'third-party-services',
    title: 'Third-Party Infrastructure & Service Providers',
    content: (
      <>
        <p>
          We rely on vetted third-party cloud and infrastructure providers to deliver Adixon Clinic OS. These providers
          process data only as needed to perform services on our behalf:
        </p>
        <ul>
          <li>
            <strong>Google Firebase:</strong> Authentication, Google Sign-In, App Check (abuse prevention), Cloud
            Messaging (push notifications), and Firebase Analytics (app diagnostics and usage metrics).
          </li>
          <li>
            <strong>Cloudinary:</strong> Secure cloud storage and delivery for uploaded clinic logos, stamps, signatures,
            and profile media.
          </li>
          <li>
            <strong>Cloud Database &amp; Hosting Providers:</strong> MongoDB for encrypted-at-rest database storage,
            Render for backend API hosting, and Netlify for web portal hosting.
          </li>
          <li>
            <strong>Transactional Email Services:</strong> SMTP / Brevo email delivery for verification codes and
            account recovery messages.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'security-controls',
    title: 'Data Security & Access Controls',
    content: (
      <>
        <p>
          We implement technical and organizational safeguards designed to protect clinical and personal information:
        </p>
        <ul>
          <li>HTTPS/TLS encryption for all data transmitted between clients and servers.</li>
          <li>Role-based access control (RBAC) and clinic-scoped permissions restricting staff access to authorized modules.</li>
          <li>Input sanitization, HTTP security headers (Helmet), parameter pollution protection, and API rate limiting.</li>
          <li>Active session tracking and audit logging for administrative and clinical API operations.</li>
        </ul>
        <div className="legal-callout">
          No method of electronic storage or transmission is 100% secure. Clinic administrators and practitioners are
          responsible for safeguarding login credentials, OTP codes, and unlocked clinic devices.
        </div>
      </>
    ),
  },
  {
    id: 'retention-deletion',
    title: 'Data Retention & Account Deletion',
    content: (
      <>
        <p>
          We retain account, clinic, and patient records for as long as your clinic account remains active or as needed
          to provide services, comply with legal obligations, resolve disputes, and enforce agreements.
        </p>
        <p>
          Clinics may deactivate or soft-delete staff and patient records within the platform. To request permanent
          deletion of your Adixon user account or clinic workspace data, email{' '}
          <a href="mailto:adixonclinicos@gmail.com" style={{ color: 'var(--color-primary)' }}>
            adixonclinicos@gmail.com
          </a>{' '}
          from your registered email address. We will verify your identity and process deletion requests within a
          reasonable timeframe, subject to applicable medical record retention laws.
        </p>
      </>
    ),
  },
  {
    id: 'healthcare-compliance',
    title: 'Healthcare Provider Responsibilities & Children’s Privacy',
    content: (
      <>
        <p>
          Adixon Clinic OS is a business and clinical management tool intended for use by licensed healthcare providers,
          clinics, and authorized medical staff aged 18 and older—not directly by minors.
        </p>
        <p>
          Where patient records include minors or sensitive health data, the treating clinic or healthcare provider acts
          as the data controller and is responsible for obtaining appropriate patient or guardian consent and complying
          with applicable healthcare and privacy regulations in their jurisdiction.
        </p>
      </>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your Rights & Choices',
    content: (
      <>
        <p>Subject to applicable law, you may:</p>
        <ul>
          <li>Access and update your clinic profile, practitioner details, and branding settings directly in the app or portal.</li>
          <li>Revoke mobile device permissions (Contacts, Photos/Camera, Notifications) at any time via OS settings.</li>
          <li>Request correction, export, or deletion of your account data by contacting our support team.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'changes-contact',
    title: 'Updates & Contact Us',
    content: (
      <>
        <p>
          We may update this Privacy Policy periodically to reflect changes in our technology, legal requirements, or
          service features. Updated versions will be posted on this page with a revised &ldquo;Last Updated&rdquo; date.
        </p>
        <p>
          If you have any questions, concerns, or data requests regarding this Privacy Policy, please contact us at:
        </p>
        <div className="legal-callout">
          <strong>Adixon Clinic OS — SignumCode</strong>
          <br />
          Email:{' '}
          <a href="mailto:adixonclinicos@gmail.com" style={{ color: 'var(--color-primary)' }}>
            adixonclinicos@gmail.com
          </a>
        </div>
      </>
    ),
  },
];

export default function PrivacyPolicy() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Privacy Policy — Adixon Clinic OS';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <LegalLayout
      badgeText="Privacy & Data Protection"
      title="Privacy Policy"
      subtitle="How Adixon Clinic OS collects, uses, secures, and protects clinic, practitioner, and patient information across our web portal and mobile applications."
      lastUpdated="December 17, 2026"
      appliesTo="Adixon Clinic OS (Web Portal, Android & iOS)"
      highlights={PRIVACY_HIGHLIGHTS}
      sections={PRIVACY_SECTIONS}
    />
  );
}
