'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Zap, TrendingDown, Target, Clock, ShieldCheck } from 'lucide-react';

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
    metric: '3x Faster Billing',
  },
  {
    id: 'purchasing',
    name: 'Purchasing',
    highlight: 'Automated PO workflows, multi-vendor approvals & cost variance alerts.',
    metric: '15% Cost Savings',
  },
  {
    id: 'inventory',
    name: 'Inventory',
    highlight: 'Multi-warehouse batch tracking, barcode scanning & automated reorder levels.',
    metric: '99.8% Accuracy',
  },
  {
    id: 'finance',
    name: 'Finance',
    highlight: 'Automated double-entry ledgers, VAT/tax filing & live cash flow P&L reporting.',
    metric: 'Instant Audit Trail',
  },
  {
    id: 'admin',
    name: 'Administration',
    highlight: 'Granular role-based permissions, automated audit logs & executive analytics.',
    metric: 'Enterprise Security',
  },
];

function ModuleMetricIcon({ id }: { id: string }) {
  switch (id) {
    case 'sales':
      return <Zap className="w-3 h-3 shrink-0" />;
    case 'purchasing':
      return <TrendingDown className="w-3 h-3 shrink-0" />;
    case 'inventory':
      return <Target className="w-3 h-3 shrink-0" />;
    case 'finance':
      return <Clock className="w-3 h-3 shrink-0" />;
    case 'admin':
    default:
      return <ShieldCheck className="w-3 h-3 shrink-0" />;
  }
}

export default function PracticalERPSection() {
  const [activeModule, setActiveModule] = useState<string>('inventory');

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
            className="bg-gradient-to-br from-[#0B1120] to-slate-900 text-white border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden"
            style={{
              padding: '24px',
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

            {/* Connected Vertical Module Timeline */}
            <div className="border-l border-slate-800 ml-2 pl-4 space-y-3 mb-6">
              {erpModules.map((m) => {
                const isSelected = activeModule === m.id;
                return (
                  <div key={m.id} className="relative">
                    {/* Timeline Indicator Dot */}
                    <span
                      className={`absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                        isSelected
                          ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]'
                          : 'bg-slate-700'
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => setActiveModule(m.id)}
                      className="w-full text-left flex items-center justify-between gap-2 py-0.5 cursor-pointer"
                      style={{ background: 'transparent', border: 'none', padding: 0 }}
                    >
                      <span
                        className={`text-sm font-semibold transition-colors duration-200 ${
                          isSelected ? 'text-white' : 'text-slate-400'
                        }`}
                      >
                        {m.name}
                      </span>

                      {isSelected && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 whitespace-nowrap">
                          <ModuleMetricIcon id={m.id} />
                          <span>{m.metric}</span>
                        </span>
                      )}
                    </button>

                    {isSelected && (
                      <p className="text-xs text-slate-300 leading-relaxed mt-1.5 mb-0">
                        {m.highlight}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Full-Width Dark-Glass CTA Button */}
            <Link
              href="/erp"
              className="w-full py-2.5 px-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium flex items-center justify-between no-underline hover:bg-cyan-500/15 transition-colors duration-200"
            >
              <span>Explore Practical ERP</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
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
