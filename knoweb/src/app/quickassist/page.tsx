'use client';

import { useState } from 'react';
import Link from 'next/link';
import { LEAD_FAILURE_MESSAGE, submitLeadToStrapi } from '@/lib/strapi';

const problemTypes = [
  'Errors or system crashing',
  'Previous developer unavailable / unresponsive',
  'Slow performance or hosting issues',
  'Website broken or security warning',
  'Uncertain whether to fix or rebuild existing software',
  'Integration or data synchronization failure',
  'Other urgent technical issue',
];

export default function QuickAssistPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    company: '',
    problemType: problemTypes[0],
    description: '',
    urgency: 'Standard (within 24 hours)',
  });
  const [submitted, setSubmitted] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const result = await submitLeadToStrapi({
      name: formData.name,
      email: formData.email,
      company: formData.company || undefined,
      inquiry: 'QuickAssist',
      message: `Problem: ${formData.problemType}\nPhone / WhatsApp: ${formData.contact}\n\n${formData.description}`,
    });

    setIsSubmitting(false);
    if (result.success) {
      setSubmitted(true);
    } else {
      setErrorMessage(LEAD_FAILURE_MESSAGE);
    }
  };

  return (
    <div className="qa-page-wrap">
      {/* ── Edge-to-edge Hero Section matching Home Page Design & Typography ── */}
      <section
        style={{
          position: 'relative',
          minHeight: 'calc(100vh - 68px)',
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#050811',
          overflow: 'hidden',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        {/* Right-Side QuickAssist Image Visual */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: '64%',
            backgroundImage: `url('/hero-team.png')`,
            backgroundPosition: 'center 35%',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            opacity: 0.85,
            zIndex: 0,
          }}
        />

        {/* Ambient Pulsating Glow 1 (Violet / Purple) */}
        <div
          style={{
            position: 'absolute',
            top: '18%',
            right: '8%',
            width: '680px',
            height: '680px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(168, 85, 247, 0.22) 0%, rgba(126, 34, 206, 0.09) 38%, transparent 72%)',
            pointerEvents: 'none',
            filter: 'blur(50px)',
            animation: 'heroAuraPulse 7s ease-in-out infinite',
            zIndex: 1,
          }}
        />

        {/* Ambient Pulsating Glow 2 (Electric Cyan / Royal Blue) */}
        <div
          style={{
            position: 'absolute',
            bottom: '12%',
            right: '24%',
            width: '460px',
            height: '460px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(0, 229, 255, 0.14) 0%, rgba(59, 130, 246, 0.08) 42%, transparent 70%)',
            pointerEvents: 'none',
            filter: 'blur(45px)',
            animation: 'heroAuraPulseSecondary 9s ease-in-out infinite alternate',
            zIndex: 1,
          }}
        />

        {/* Left-to-Right Dark Gradient Vignette for Guaranteed WCAG Contrast */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, #050811 0%, #050811 38%, rgba(5, 8, 17, 0.88) 56%, rgba(5, 8, 17, 0.28) 82%, transparent 100%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* Mobile Top-to-Bottom Vignette Overlay */}
        <div
          className="block md:hidden"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, #050811 0%, #050811 40%, rgba(5, 8, 17, 0.70) 70%, rgba(5, 8, 17, 0.15) 100%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* Edge-to-edge Content Container with Generous Left Alignment matching Home */}
        <div
          className="container-max"
          style={{
            position: 'relative',
            zIndex: 3,
            paddingTop: '64px',
            paddingBottom: '72px',
            width: '100%',
          }}
        >
          <div style={{ maxWidth: '680px' }}>
            {/* Top Breadcrumb */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.85rem',
                marginBottom: '24px',
              }}
            >
              <Link
                href="/"
                style={{
                  color: '#00E5FF',
                  textDecoration: 'none',
                  fontWeight: 500,
                  transition: 'color 0.2s ease',
                }}
              >
                Home
              </Link>
              <span style={{ color: 'rgba(255, 255, 255, 0.35)' }}>/</span>
              <span style={{ color: '#E2E8F0', fontWeight: 500 }}>QuickAssist</span>
            </div>

            {/* Main Headline (H1): Clean 2-line flow without awkward floating dash */}
            <h1
              style={{
                fontFamily:
                  "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(2.4rem, 4.6vw, 4.1rem)',
                fontWeight: 300,
                lineHeight: 1.15,
                color: '#FFFFFF',
                letterSpacing: '-0.025em',
                marginBottom: '24px',
              }}
            >
              QuickAssist
              <span
                style={{
                  display: 'block',
                  color: '#FFFFFF',
                }}
              >
                Not Sure What to Do?
              </span>
            </h1>

            {/* Description Paragraph: Exact styling as Home Hero (400 weight, #94A3B8, max-width ~620px) */}
            <p
              style={{
                fontFamily:
                  "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(1.05rem, 1.35vw, 1.2rem)',
                fontWeight: 400,
                lineHeight: 1.65,
                color: '#94A3B8',
                maxWidth: '620px',
                margin: 0,
              }}
            >
              Facing software errors, poor support, an unavailable developer, or website problems? Knoweb QuickAssist helps you understand the situation and explore viable next steps with rapid, independent technical problem triage.
            </p>
          </div>
        </div>
      </section>

      {/* ── Main Content Grid: Form + Scenarios ── */}
      <section style={{ paddingTop: '56px' }}>
        <div className="container-max">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr',
              gap: '40px',
              alignItems: 'start',
            }}
            className="qa-grid"
          >
            {/* Left: QuickAssist Request Form */}
            <div className="qa-form-card">
              <h2 className="qa-title">
                Describe Your Situation
              </h2>
              <p className="qa-desc">
                Provide a quick summary of what is happening. A technical specialist will review your issue and advise on viable next steps.
              </p>

              {submitted ? (
                <div
                  style={{
                    padding: '32px 20px',
                    textAlign: 'center',
                    background: 'rgba(22, 163, 74, 0.1)',
                    borderRadius: '12px',
                    border: '1px solid rgba(22, 163, 74, 0.3)',
                  }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      background: '#16A34A',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 16px',
                      fontSize: '1.4rem',
                    }}
                  >
                    ✓
                  </div>
                  <h3
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      color: '#16A34A',
                      marginBottom: '8px',
                    }}
                  >
                    QuickAssist Request Received
                  </h3>
                  <p style={{ color: '#86EFAC', fontSize: '0.92rem', lineHeight: 1.5 }}>
                    Thank you. A Knoweb technical specialist will review your details and reach out to you directly to guide you on the next steps.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div>
                    <label className="qa-label">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Priyantha Silva"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="qa-input"
                    />
                  </div>

                  <div>
                    <label className="qa-label" htmlFor="qa-email">
                      Email *
                    </label>
                    <input
                      id="qa-email"
                      type="email"
                      required
                      placeholder="e.g. you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="qa-input"
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div>
                      <label className="qa-label">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. +94 77 123 4567"
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                        className="qa-input"
                      />
                    </div>
                    <div>
                      <label className="qa-label">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. ABC Holdings"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="qa-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="qa-label">
                      What best describes your problem? *
                    </label>
                    <select
                      value={formData.problemType}
                      onChange={(e) => setFormData({ ...formData, problemType: e.target.value })}
                      className="qa-input"
                    >
                      {problemTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="qa-label">
                      Explain what is happening *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="e.g. Our billing system displays an error whenever we try to close monthly accounts. The developer who created it is unreachable and we cannot afford downtime."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="qa-input"
                      style={{ resize: 'vertical' }}
                    />
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      style={{
                        padding: '12px 16px',
                        background: '#FEF2F2',
                        border: '1px solid #FCA5A5',
                        borderRadius: '8px',
                        color: '#991B1B',
                        fontSize: '0.875rem',
                      }}
                    >
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="qa-btn-submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Submit for QuickAssist Review >'}
                  </button>

                  <p
                    style={{
                      fontSize: '0.8rem',
                      color: '#94A3B8',
                      textAlign: 'center',
                      margin: 0,
                    }}
                  >
                    No obligation. Initial review helps identify whether a fix, takeover, or alternative solution is appropriate.
                  </p>
                </form>
              )}
            </div>

            {/* Right: Differentiation & Common Situations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Differentiation card */}
              <div className="qa-diff-card">
                <h3 className="qa-title" style={{ fontSize: '1.25rem', marginBottom: '16px' }}>
                  QuickAssist vs. Knoweb Services
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div className="qa-subbox-1">
                    <div className="qa-subbox-1-title">
                      QuickAssist (Problem-Driven)
                    </div>
                    <div className="qa-subbox-1-desc">
                      For businesses experiencing issues, errors, or sudden roadblocks who need impartial guidance on what to do next.
                    </div>
                  </div>

                  <div className="qa-subbox-2">
                    <div className="qa-subbox-2-title">
                      Knoweb Services (Project-Driven)
                    </div>
                    <div className="qa-subbox-2-desc">
                      For businesses with defined requirements seeking new website development, custom software build, or ongoing scheduled maintenance.
                    </div>
                  </div>
                </div>
              </div>

              {/* How it works */}
              <div className="qa-steps-card">
                <h3 className="qa-title" style={{ fontSize: '1.2rem', marginBottom: '20px' }}>
                  How QuickAssist Operates
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div style={{ display: 'flex', gap: '14px' }}>
                    <div className="qa-step-num">
                      1
                    </div>
                    <div>
                      <h4 className="qa-step-title">
                        Initial Assessment
                      </h4>
                      <p className="qa-step-desc">
                        We review symptoms, error logs, and accessibility to understand the root cause.
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '14px' }}>
                    <div className="qa-step-num">
                      2
                    </div>
                    <div>
                      <h4 className="qa-step-title">
                        Feasibility Review
                      </h4>
                      <p className="qa-step-desc">
                        We evaluate whether your current system can be repaired or if an alternative path is more sensible.
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '14px' }}>
                    <div className="qa-step-num">
                      3
                    </div>
                    <div>
                      <h4 className="qa-step-title">
                        Clear Recommendation
                      </h4>
                      <p className="qa-step-desc">
                        You receive straightforward technical recommendations and an agreed scope before any billable work starts.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        /* QuickAssist Base & Light Theme */
        .qa-page-wrap {
          background: #F8FAFC;
          padding-bottom: 90px;
          min-height: 100vh;
          transition: background 0.3s ease;
        }
        .qa-form-card {
          background: #FFFFFF;
          border-radius: 18px;
          border: 1px solid #E2E8F0;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          padding: 36px 32px;
          transition: all 0.3s ease;
        }
        .qa-title {
          font-family: 'Inter', sans-serif;
          font-size: 1.45rem;
          font-weight: 800;
          color: #0A192F;
          margin-bottom: 8px;
          letter-spacing: -0.02em;
        }
        .qa-desc {
          color: #64748B;
          font-size: 0.92rem;
          line-height: 1.55;
          margin-bottom: 26px;
        }
        .qa-label {
          display: block;
          font-size: 0.86rem;
          font-weight: 600;
          color: #1E293B;
          margin-bottom: 6px;
        }
        .qa-input {
          width: 100%;
          padding: 12px 14px;
          border-radius: 9px;
          border: 1px solid #CBD5E1;
          font-size: 0.92rem;
          color: #0F172A;
          background: #FFFFFF;
          outline: none;
          transition: all 0.2s ease;
        }
        .qa-input:focus {
          border-color: #0066FF;
          box-shadow: 0 0 0 3px rgba(0, 102, 255, 0.15);
        }
        .qa-btn-submit {
          background: linear-gradient(135deg, #0066FF 0%, #004FEB 100%);
          color: #FFFFFF;
          font-weight: 700;
          font-size: 0.98rem;
          padding: 14px 24px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-top: 6px;
          box-shadow: 0 4px 18px rgba(0, 102, 255, 0.35);
        }
        .qa-btn-submit:hover {
          background: linear-gradient(135deg, #0052CC 0%, #003DB8 100%);
          transform: translateY(-1px);
          box-shadow: 0 6px 24px rgba(0, 102, 255, 0.5);
        }
        .qa-diff-card {
          background: #FFFFFF;
          border-radius: 18px;
          border: 1px solid #E2E8F0;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
          padding: 28px 24px;
          transition: all 0.3s ease;
        }
        .qa-subbox-1 {
          background: #F0F9FF;
          padding: 16px 18px;
          border-radius: 10px;
          border-left: 4px solid #0066FF;
          transition: all 0.2s ease;
        }
        .qa-subbox-1-title {
          font-weight: 700;
          font-size: 0.92rem;
          color: #0066FF;
          margin-bottom: 4px;
        }
        .qa-subbox-1-desc {
          font-size: 0.86rem;
          color: #334155;
          line-height: 1.5;
        }
        .qa-subbox-2 {
          background: #F8FAFC;
          padding: 16px 18px;
          border-radius: 10px;
          border-left: 4px solid #64748B;
          transition: all 0.2s ease;
        }
        .qa-subbox-2-title {
          font-weight: 700;
          font-size: 0.92rem;
          color: #1E293B;
          margin-bottom: 4px;
        }
        .qa-subbox-2-desc {
          font-size: 0.86rem;
          color: #475569;
          line-height: 1.5;
        }
        .qa-steps-card {
          background: #FFFFFF;
          border-radius: 18px;
          border: 1px solid #E2E8F0;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
          padding: 28px 24px;
          transition: all 0.3s ease;
        }
        .qa-step-num {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: linear-gradient(135deg, #0066FF 0%, #004FEB 100%);
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.85rem;
          flex-shrink: 0;
          box-shadow: 0 2px 8px rgba(0, 102, 255, 0.3);
        }
        .qa-step-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: #0F172A;
          margin-bottom: 3px;
        }
        .qa-step-desc {
          font-size: 0.86rem;
          color: #64748B;
          line-height: 1.5;
          margin: 0;
        }

        /* ── Dark Mode Precision Luxury Theme ── */
        html.dark .qa-page-wrap {
          background: #050B14 !important;
        }
        html.dark .qa-form-card {
          background: rgba(13, 28, 52, 0.85) !important;
          border: 1px solid rgba(0, 102, 255, 0.4) !important;
          box-shadow: 0 20px 50px -10px rgba(0, 0, 0, 0.6), 0 0 30px rgba(0, 102, 255, 0.15) !important;
          backdrop-filter: blur(16px);
        }
        html.dark .qa-title {
          color: #FFFFFF !important;
        }
        html.dark .qa-desc {
          color: #94A3B8 !important;
        }
        html.dark .qa-label {
          color: #E2E8F0 !important;
        }
        html.dark .qa-input {
          background: rgba(7, 16, 34, 0.9) !important;
          border: 1px solid rgba(255, 255, 255, 0.16) !important;
          color: #FFFFFF !important;
        }
        html.dark .qa-input:focus {
          border-color: #00E5FF !important;
          box-shadow: 0 0 12px rgba(0, 229, 255, 0.3) !important;
        }
        html.dark .qa-input option {
          background: #0A1322 !important;
          color: #FFFFFF !important;
        }
        html.dark .qa-diff-card {
          background: rgba(13, 28, 52, 0.85) !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5) !important;
          backdrop-filter: blur(16px);
        }
        html.dark .qa-subbox-1 {
          background: rgba(0, 229, 255, 0.08) !important;
          border-left: 4px solid #00E5FF !important;
        }
        html.dark .qa-subbox-1-title {
          color: #00E5FF !important;
        }
        html.dark .qa-subbox-1-desc {
          color: #CBD5E1 !important;
        }
        html.dark .qa-subbox-2 {
          background: rgba(255, 255, 255, 0.04) !important;
          border-left: 4px solid #3B82F6 !important;
        }
        html.dark .qa-subbox-2-title {
          color: #60A5FA !important;
        }
        html.dark .qa-subbox-2-desc {
          color: #94A3B8 !important;
        }
        html.dark .qa-steps-card {
          background: rgba(13, 28, 52, 0.85) !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5) !important;
          backdrop-filter: blur(16px);
        }
        html.dark .qa-step-num {
          background: linear-gradient(135deg, #0057FF 0%, #00E5FF 100%) !important;
          box-shadow: 0 0 12px rgba(0, 229, 255, 0.35) !important;
        }
        html.dark .qa-step-title {
          color: #FFFFFF !important;
        }
        html.dark .qa-step-desc {
          color: #94A3B8 !important;
        }

        @media (max-width: 900px) {
          .qa-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .qa-form-card {
            padding: 28px 20px !important;
          }
        }
      `}</style>
    </div>
  );
}
