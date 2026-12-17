import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import LegalLayout from '../../components/legal/LegalLayout';

const TERMS_HIGHLIGHTS = [
  {
    label: 'Clinical Tool Only',
    text: 'Adixon supports documentation and clinic workflows; licensed clinicians remain responsible for all medical decisions.',
  },
  {
    label: 'Your Clinic Content',
    text: 'Clinics retain ownership of their branding, logos, signatures, and patient records stored in their workspace.',
  },
  {
    label: 'Responsible Access',
    text: 'Account holders must safeguard login credentials, OTP codes, and role permissions assigned to clinic staff.',
  },
];

const TERMS_SECTIONS = [
  {
    id: 'acceptance',
    title: 'Acceptance of Terms',
    content: (
      <>
        <p>
          These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your access to and use of{' '}
          <strong>Adixon Clinic OS</strong>—including the web portal, administrative dashboard, REST APIs, and the Adixon
          Clinic OS mobile applications for Android and iOS (collectively, the &ldquo;Service&rdquo;)—operated by
          SignumCode (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;).
        </p>
        <p>
          By creating an account, signing in, or using the Service, you agree to be bound by these Terms and our{' '}
          <Link to="/privacy-policy" style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
            Privacy Policy
          </Link>
          . If you are using the Service on behalf of a clinic or healthcare organization, you represent that you have
          authority to bind that organization to these Terms.
        </p>
      </>
    ),
  },
  {
    id: 'eligibility',
    title: 'Eligibility & Authorized Clinical Use',
    content: (
      <>
        <p>
          Adixon Clinic OS is designed for authorized healthcare clinics, licensed physicians, and designated clinic
          staff. To use the Service, you must be at least 18 years of age and legally permitted to operate or assist
          within a clinical practice in your jurisdiction.
        </p>
        <p>
          Multi-tenant clinic workspaces may only be accessed by personnel explicitly authorized by the clinic
          administrator or platform administrator.
        </p>
      </>
    ),
  },
  {
    id: 'accounts-security',
    title: 'Accounts, Staff Roles & Security',
    content: (
      <>
        <ul>
          <li>
            <strong>Accurate Information:</strong> You agree to provide accurate practitioner, clinic, and medical
            registration information and keep it updated, especially where printed on prescriptions or medical
            certificates.
          </li>
          <li>
            <strong>Credential Confidentiality:</strong> You are responsible for maintaining the confidentiality of your
            passwords, Google Sign-In sessions, and OTP verification codes, and for all activities occurring under your
            account.
          </li>
          <li>
            <strong>Role-Based Permissions:</strong> Clinic administrators are responsible for appropriately configuring
            staff access permissions (such as patients, appointments, prescriptions, medicines, certificates, and
            templates) and promptly revoking access when staff leave.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'medical-disclaimer',
    title: 'Clinical & Medical Disclaimer',
    content: (
      <>
        <div className="legal-callout">
          <strong>Important Medical Notice:</strong> Adixon Clinic OS is a practice management and clinical
          documentation software platform. It does <strong>not</strong> provide medical advice, clinical diagnosis,
          treatment recommendations, or emergency medical services.
        </div>
        <p>
          All prescriptions, medicine dosages, lab test orders, medical certificates, patient instructions, and consent
          forms created or exported through Adixon are authored and verified solely by the treating clinician or clinic.
          You remain exclusively responsible for clinical accuracy, patient safety, drug interaction checks, and
          professional medical judgment.
        </p>
      </>
    ),
  },
  {
    id: 'patient-consent-compliance',
    title: 'Patient Consent & Regulatory Compliance',
    content: (
      <>
        <p>
          You are solely responsible for ensuring that your clinic&rsquo;s collection, entry, storage, printing, and
          sharing of patient health records comply with all applicable healthcare, medical record, electronic
          prescription, and data privacy laws in your region—including obtaining any required patient consents prior to
          recording or transmitting patient data.
        </p>
      </>
    ),
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable Use & Prohibited Conduct',
    content: (
      <>
        <p>When using Adixon Clinic OS, you agree not to:</p>
        <ul>
          <li>Access or attempt to access data belonging to another clinic workspace without authorization.</li>
          <li>Bypass, probe, or interfere with authentication, firewall rules, rate limiters, or security controls.</li>
          <li>Reverse engineer, decompile, scrape, or automate excessive requests against the Service APIs.</li>
          <li>Upload malicious files, unlawful content, or fraudulent medical credentials, stamps, or signatures.</li>
          <li>Use the Service in any manner that violates applicable laws or medical licensing regulations.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property & Clinic Content',
    content: (
      <>
        <p>
          <strong>Platform Ownership:</strong> All software code, user interfaces, trademarks, logos, and documentation
          comprising Adixon Clinic OS remain the exclusive property of SignumCode and its licensors.
        </p>
        <p>
          <strong>Your Clinic Data:</strong> You retain full ownership of all clinic branding assets (logos, stamps,
          signatures), custom templates, and patient/clinical records you upload or create in Adixon. You grant us a
          limited, non-exclusive license to host, process, and render this content solely to provide and maintain the
          Service for you.
        </p>
      </>
    ),
  },
  {
    id: 'availability',
    title: 'Service Availability & Third-Party Services',
    content: (
      <>
        <p>
          While we strive for high availability and reliable PDF and API performance, we do not guarantee uninterrupted
          or error-free operation. Scheduled maintenance, cloud hosting outages, or third-party service disruptions
          (such as Firebase, Cloudinary, MongoDB, or email delivery providers) may temporarily affect availability.
        </p>
        <p>
          Clinics should maintain appropriate operational backups of critical clinical records where required by local
          practice regulations.
        </p>
      </>
    ),
  },
  {
    id: 'limitation-liability',
    title: 'Disclaimer of Warranties & Limitation of Liability',
    content: (
      <>
        <p>
          To the maximum extent permitted by applicable law, the Service is provided on an &ldquo;AS IS&rdquo; and
          &ldquo;AS AVAILABLE&rdquo; basis without warranties of any kind, whether express, implied, or statutory,
          including merchantability, fitness for a particular purpose, or non-infringement.
        </p>
        <p>
          To the fullest extent permitted by law, SignumCode and its affiliates shall not be liable for any indirect,
          incidental, special, consequential, or punitive damages, loss of profits, data loss, or clinical liability
          arising out of or related to your use of (or inability to use) the Service.
        </p>
      </>
    ),
  },
  {
    id: 'termination',
    title: 'Suspension & Termination',
    content: (
      <>
        <p>
          We may suspend or terminate access to your account or clinic workspace if you violate these Terms, pose a
          security risk to the platform, or engage in unauthorized or unlawful activity. You may stop using the Service
          at any time and request account deletion by contacting us.
        </p>
      </>
    ),
  },
  {
    id: 'changes-law',
    title: 'Changes to Terms & Governing Law',
    content: (
      <>
        <p>
          We may revise these Terms from time to time. Continued use of Adixon Clinic OS after updated Terms are
          posted constitutes acceptance of the revised Terms.
        </p>
        <p>
          These Terms are governed by the applicable laws of India, without regard to conflict-of-law principles,
          subject to mandatory consumer or healthcare protections applicable in your jurisdiction.
        </p>
      </>
    ),
  },
  {
    id: 'contact',
    title: 'Contact Information',
    content: (
      <>
        <p>For questions about these Terms &amp; Conditions or clinic workspace support, please reach out to:</p>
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

export default function TermsAndConditions() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Terms & Conditions — Adixon Clinic OS';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <LegalLayout
      badgeText="Terms of Service"
      title="Terms & Conditions"
      subtitle="The rules, clinical responsibilities, and service terms governing your use of the Adixon Clinic OS web portal and mobile applications."
      lastUpdated="December 17, 2026"
      appliesTo="Adixon Clinic OS (Web Portal, Android & iOS)"
      highlights={TERMS_HIGHLIGHTS}
      sections={TERMS_SECTIONS}
    />
  );
}
