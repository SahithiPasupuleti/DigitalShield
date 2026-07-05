import React, { useState } from 'react';
import { 
  AlertOctagon, 
  Phone, 
  Globe, 
  Lock, 
  FileText,
  CheckSquare,
  AlertTriangle,
  ArrowRight,
  Shield
} from 'lucide-react';

export default function EmergencyPage() {
  const [activeCategory, setActiveCategory] = useState('link');

  const recoveryScenarios = {
    link: {
      title: 'Clicked a Malicious Link',
      checklists: [
        'Disconnect your device from Wi-Fi and mobile data immediately to stop background data transmission.',
        'Clear your browser cookies, cache, and history entries.',
        'Check your downloads folder. Delete any files that were downloaded during or after the click.',
        'Change passwords for critical accounts (email, banking) if they were autofilled or input on the page.',
        'Run an antivirus or malware scan on your mobile or desktop device.'
      ],
      warning: 'Do not fill in any forms or submit OTP codes on unverified pages. A safe domain will never mask itself behind URL shorteners.'
    },
    otp: {
      title: 'Shared a One-Time Password (OTP)',
      checklists: [
        'Contact your bank immediately via their official customer helpline to freeze your accounts, cards, and UPI portals.',
        'Call the National Cyber Crime Helpline at 1930 immediately to report the transaction token.',
        'Change your bank account netbanking password and lock mobile application logins.',
        'De-register your UPI profile on Google Pay, PhonePe, or Paytm if they are compromised.',
        'Inspect bank statements for unauthorized transactions.'
      ],
      warning: 'Bank executives or HR recruiters will never request OTPs. Sharing an OTP gives attackers access to execute financial transfers.'
    },
    app: {
      title: 'Installed a Suspicious Application',
      checklists: [
        'Enable airplane mode immediately to isolate the application from command-and-control servers.',
        'Uninstall the app: Go to Settings -> Apps -> Locate the app and select Uninstall (or force stop first).',
        'Check app admin privileges: Remove device administrator rights if the app has enabled them (Settings -> Security -> Device Admin).',
        'Backup critical photos/documents manually, and execute a factory reset if device controls are locked.',
        'Change all financial and email account credentials that were used while the app was active.'
      ],
      warning: 'Attackers distribute malicious APKs via WhatsApp or SMS. Never download apps outside the official Google Play Store or Apple App Store.'
    },
    money: {
      title: 'Sent Money to a Scammer',
      checklists: [
        'Contact your bank or payment app (Paytm, GPay) support team to report the fraudulent UPI ID/account and request a chargeback.',
        'File a formal cybercrime report immediately at the official portal: cybercrime.gov.in.',
        'Call the 1930 Helpline and report transaction reference numbers (RRN or UTR numbers).',
        'Save screenshots of all chat communications, payment receipts, UPI IDs, and account numbers.',
        'Do not pay secondary fees (such as "refundable clearance tax" or "withdraw fees") that scammers claim will release your original money.'
      ],
      warning: 'Scammers gamify tasks and show mock balances to trick users into depositing larger amounts. Cut communications immediately.'
    },
    account: {
      title: 'Stolen / Compromised Account',
      checklists: [
        'Navigate to the official account login page and use the "Forgot Password" or account recovery link.',
        'Check login logs and terminate all active user sessions on other devices.',
        'Enable Two-Factor Authentication (2FA) immediately using Google Authenticator or SMS verification.',
        'Notify your contacts on social channels that your profile has been compromised to prevent secondary scams.',
        'Inspect recovery phone numbers and email settings to ensure the attacker has not changed them.'
      ],
      warning: 'Ensure 2FA keys are set up on all email and messaging platforms (such as WhatsApp -> Settings -> Account -> Two-step verification).'
    }
  };

  return (
    <div className="module-container" style={{ maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
      
      {/* Page Header */}
      <div className="module-header">
        <div className="module-icon" style={{ background: 'rgba(239, 68, 68, 0.15)', color: 'var(--high-risk)' }}>
          <AlertOctagon size={28} />
        </div>
        <div>
          <h2 style={{ fontSize: '1.75rem' }}>Emergency Response Center</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Immediate recovery guidelines and official reporting channels for active cybersecurity threats.
          </p>
        </div>
      </div>

      {/* Critical Help Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '10px' }}>
        
        {/* 1930 Helpline */}
        <div className="glass-card" style={{ borderLeft: '4px solid var(--high-risk)', display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--high-risk)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Phone size={22} />
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 800 }}>National Cyber Helpline</h4>
            <span style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--high-risk)', fontFamily: 'monospace' }}>1930</span>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '2px' }}>Call immediately (within golden hour) to freeze transactions.</p>
          </div>
        </div>

        {/* Cyber Crime Portal */}
        <div className="glass-card" style={{ borderLeft: '4px solid var(--primary-blue)', display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Globe size={22} />
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Official Reporting Portal</h4>
            <a 
              href="https://cybercrime.gov.in" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--primary-blue)', display: 'inline-flex', alignItems: 'center', gap: '4px', textDecoration: 'underline', marginTop: '4px' }}
            >
              cybercrime.gov.in
              <ArrowRight size={14} />
            </a>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '4px' }}>Govt of India portal to file official cyber complaints.</p>
          </div>
        </div>

      </div>

      {/* Main Recovery Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: '24px', marginTop: '20px' }}>
        
        {/* Navigation Selector list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, paddingLeft: '8px' }}>Threat Recovery Guides</span>
          {Object.keys(recoveryScenarios).map((key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              style={{
                textAlign: 'left',
                background: activeCategory === key ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                border: '1px solid ' + (activeCategory === key ? 'var(--primary-blue)' : 'var(--border-color)'),
                color: activeCategory === key ? 'var(--primary-blue)' : 'var(--text-primary)',
                padding: '14px 18px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: '0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              {recoveryScenarios[key].title}
              <ChevronRight size={16} style={{ opacity: activeCategory === key ? 1 : 0.3 }} />
            </button>
          ))}
        </div>

        {/* Detailed Recovery Action Checklist */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Shield size={20} style={{ color: 'var(--primary-blue)' }} />
            Recovery Actions: {recoveryScenarios[activeCategory].title}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {recoveryScenarios[activeCategory].checklists.map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{ 
                  width: '22px', 
                  height: '22px', 
                  borderRadius: '4px', 
                  background: 'rgba(59, 130, 246, 0.1)', 
                  color: 'var(--primary-blue)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  fontFamily: 'monospace',
                  fontWeight: 700,
                  flexShrink: 0,
                  marginTop: '2px'
                }}>
                  {i + 1}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: '1.5' }}>{step}</p>
              </div>
            ))}
          </div>

          <div style={{ 
            background: 'rgba(245, 158, 11, 0.03)', 
            border: '1px solid rgba(245, 158, 11, 0.15)', 
            padding: '16px', 
            borderRadius: '8px', 
            marginTop: '10px',
            display: 'flex',
            gap: '12px',
            alignItems: 'flex-start'
          }}>
            <AlertTriangle size={20} style={{ color: 'var(--medium-risk)', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong style={{ display: 'block', fontSize: '0.85rem', color: 'var(--medium-risk)', marginBottom: '4px' }}>Critical Notice</strong>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                {recoveryScenarios[activeCategory].warning}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Password Reset Guide */}
      <div className="glass-card" style={{ marginTop: '24px' }}>
        <h3 style={{ fontSize: '1.15rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Lock size={18} style={{ color: 'var(--primary-blue)' }} />
          Password Reset & Account Securing Guide
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: '1.5', marginBottom: '16px' }}>
          If you believe an attacker has intercepted your passwords or session tokens:
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
          <div style={{ borderLeft: '3px solid var(--border-color)', paddingLeft: '12px' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '4px' }}>1. Lock Netbanking</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>Use your bank's dedicated SMS command or block portal to freeze credentials immediately.</p>
          </div>
          <div style={{ borderLeft: '3px solid var(--border-color)', paddingLeft: '12px' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '4px' }}>2. Reset Recovery Email</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>Check email security parameters to ensure your recovery phone/email is unchanged.</p>
          </div>
          <div style={{ borderLeft: '3px solid var(--border-color)', paddingLeft: '12px' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '4px' }}>3. Reset Session Tokens</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>Under account settings, choose "Logout from all other active device sessions".</p>
          </div>
          <div style={{ borderLeft: '3px solid var(--border-color)', paddingLeft: '12px' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '4px' }}>4. Enable App Authenticator</h4>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>Transition from SMS-based 2FA to software app keys like Google Authenticator.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
