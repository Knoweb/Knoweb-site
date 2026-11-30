'use client';

import { useState } from 'react';
import Link from 'next/link';

interface ErpModule {
  id: string;
  name: string;
  highlight: string;
  metric: string;
}

const erpModules: ErpModule[] = [
  {
    id: 'sales',
    name: 'Sales',
    highlight: 'Quotation-to-invoice automation, client CRM & real-time dispatch tracking.',
    metric: '⚡ 3x Faster Billing',
  },
  {
    id: 'purchasing',
    name: 'Purchasing',
    highlight: 'Automated PO workflows, multi-vendor approvals & cost variance alerts.',
    metric: '📉 15% Cost Savings',
  },
  {
    id: 'inventory',
    name: 'Inventory',
    highlight: 'Multi-warehouse batch tracking, barcode scanning & automated reorder levels.',
    metric: '🎯 99.8% Stock Accuracy',
  },
  {
    id: 'finance',
    name: 'Finance',
    highlight: 'Automated double-entry ledgers, VAT/tax filing & live cash flow P&L reporting.',
    metric: '⏱️ Instant Audit Trail',
  },
  {
    id: 'admin',
    name: 'Administration',
    highlight: 'Granular role-based permissions, automated audit logs & executive analytics.',
    metric: '🔒 Enterprise Security',
  },
];

export default function PracticalERPSection() {
  const [activeModule, setActiveModule] = useState<string>('inventory');
  const currentModule = erpModules.find((m) => m.id === activeModule) || erpModules[2];

  return (
    <section
      className="kw-section-base"
      style={{
        paddingTop: '36px',
        paddingBottom: '36px',
        background: 'var(--bg-base)',
        transition: 'background 0.3s ease',
      }}
    >
      <div className="container-max">
        {/* ── Mobile View: Dark Interactive Bento Card (< 768px) ── */}
        <div className="block md:hidden">
          <div
            className="bg-gradient-to-br from-[#0B1120] to-slate-900 text-white border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden"
            style={{
              boxShadow: '0 16px 36px -10px rgba(0, 0, 0, 0.5), 0 0 24px rgba(6, 182, 212, 0.08)',
            }}
          >
            {/* Subtle background cyan ambient glow */}
            <div
              style={{
                position: 'absolute',
                top: '-20%',
                right: '-10%',
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%)',
                filter: 'blur(32px)',
                pointerEvents: 'none',
              }}
            />

            {/* Section Eyebrow */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: "var(--font-sans), 'Inter', sans-serif",
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#38BDF8',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '8px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#38BDF8', boxShadow: '0 0 8px #38BDF8' }} />
              PRACTICAL ERP
            </div>

            {/* Headline */}
            <h2
              style={{
                fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif",
                fontSize: '1.28rem',
                fontWeight: 700,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                lineHeight: 1.25,
                margin: '0 0 14px',
              }}
            >
              One configurable platform for connected business operations.
            </h2>

            {/* Interactive Module Pill Chips */}
            <div className="flex flex-wrap gap-2 mb-3.5">
              {erpModules.map((m) => {
                const isSelected = activeModule === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveModule(m.id)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '9999px',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      border: isSelected ? '1px solid #38BDF8' : '1px solid rgba(51, 65, 85, 0.7)',
                      background: isSelected ? 'rgba(56, 189, 248, 0.18)' : 'rgba(15, 23, 42, 0.6)',
                      color: isSelected ? '#38BDF8' : '#94A3B8',
                      boxShadow: isSelected ? '0 0 12px rgba(56, 189, 248, 0.3)' : 'none',
                      transition: 'all 0.2s ease',
                      cursor: 'pointer',
                    }}
                  >
                    {m.name}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Mini-Preview Box */}
            <div
              style={{
                background: 'rgba(5, 10, 20, 0.85)',
                border: '1px solid rgba(51, 65, 85, 0.75)',
                borderRadius: '12px',
                padding: '12px 14px',
                marginBottom: '16px',
                backdropFilter: 'blur(8px)',
                transition: 'all 0.25s ease',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  marginBottom: '6px',
                }}
              >
                <span
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: '#E2E8F0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#38BDF8' }} />
                  {currentModule.name} Capability
                </span>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    padding: '2px 8px',
                    borderRadius: '9999px',
                    background: 'rgba(56, 189, 248, 0.15)',
                    color: '#38BDF8',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {currentModule.metric}
                </span>
              </div>
              <p
                style={{
                  fontSize: '0.80rem',
                  color: '#CBD5E1',
                  lineHeight: 1.5,
                  margin: 0,
                  fontFamily: "var(--font-sans), 'Inter', sans-serif",
                }}
              >
                {currentModule.highlight}
              </p>
            </div>

            {/* Cyan CTA Link */}
            <div>
              <Link
                href="/erp"
                style={{
                  fontFamily: "var(--font-sans), 'Inter', sans-serif",
                  color: '#38BDF8',
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                  fontSize: '0.92rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  textDecoration: 'none',
                  transition: 'gap 0.2s ease',
                }}
              >
                <span>Explore Practical ERP</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ── Desktop View: Outlined Container Box (>= 768px) ── */}
        <div
          className="kw-card-container hidden md:block"
          style={{
            background: 'var(--bg-card)',
            borderRadius: '16px',
            border: '1px solid var(--border)',
            padding: '40px 36px',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(0, 174, 239, 0.45)';
            e.currentTarget.style.boxShadow =
              '0 8px 30px rgba(0, 0, 0, 0.25), 0 0 15px rgba(0, 174, 239, 0.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <div
            className="section-eyebrow"
            style={{
              fontFamily: "var(--font-sans), 'Inter', sans-serif",
              fontSize: '0.8125rem',
              fontWeight: 600,
              color: '#0066FF',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '8px',
            }}
          >
            PRACTICAL ERP
          </div>

          <h2
            className="kw-heading"
            style={{
              fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.025em',
              lineHeight: 1.2,
              marginBottom: '14px',
            }}
          >
            One configurable platform for connected business operations.
          </h2>

          <p
            className="kw-muted"
            style={{
              fontFamily: "var(--font-sans), 'Inter', sans-serif",
              fontSize: '0.96rem',
              fontWeight: 500,
              color: 'var(--text-muted)',
              marginBottom: '26px',
              letterSpacing: '-0.005em',
              lineHeight: 1.6,
            }}
          >
            Sales &nbsp;/&nbsp; Purchasing &nbsp;/&nbsp; Inventory &nbsp;/&nbsp; Finance &nbsp;/&nbsp; Administration
          </p>

          <div>
            <Link
              href="/erp"
              className="kw-link"
              style={{
                fontFamily: "var(--font-sans), 'Inter', sans-serif",
                color: '#00AEEF',
                fontWeight: 500,
                letterSpacing: '-0.01em',
                fontSize: '1rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'gap 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.gap = '10px';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.gap = '6px';
              }}
            >
              Explore Practical ERP &gt;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
