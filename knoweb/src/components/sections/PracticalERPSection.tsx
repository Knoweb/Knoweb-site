'use client';

import { useState } from 'react';
import Link from 'next/link';
import { z } from 'zod';
import { ArrowRight, Zap, TrendingDown, Target, Clock, ShieldCheck } from 'lucide-react';

const ErpModuleSchema = z.object({
  id: z.enum(['sales', 'purchasing', 'inventory', 'finance', 'admin']),
  name: z.string(),
  highlight: z.string(),
  metric: z.string(),
});

type ErpModule = z.infer<typeof ErpModuleSchema>;

const erpModules: ErpModule[] = z.array(ErpModuleSchema).parse([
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
]);

function ModuleMetricIcon({ id, className = 'w-4 h-4 shrink-0' }: { id: string; className?: string }) {
  switch (id) {
    case 'sales':
      return <Zap className={className} />;
    case 'purchasing':
      return <TrendingDown className={className} />;
    case 'inventory':
      return <Target className={className} />;
    case 'finance':
      return <Clock className={className} />;
    case 'admin':
    default:
      return <ShieldCheck className={className} />;
  }
}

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
        {/* ── Mobile View: Elevated Glass Bento (< 768px) ── */}
        <div className="block md:hidden">
          <div
            className="rounded-3xl bg-[#070D19] border border-slate-800 p-6 text-white shadow-2xl relative overflow-hidden"
            style={{ padding: '24px' }}
          >
            {/* Top-right cyan ambient glow */}
            <div className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-cyan-500/15 blur-3xl" />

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
                margin: '0 0 18px',
              }}
            >
              One configurable platform for connected business operations.
            </h2>

            {/* Horizontal Scrollable Pill Row */}
            <div
              className="flex overflow-x-auto no-scrollbar pb-1"
              style={{ gap: '8px', marginTop: '20px', marginBottom: '20px' }}
            >
              {erpModules.map((m) => {
                const isSelected = activeModule === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveModule(m.id)}
                    className={`shrink-0 rounded-full text-xs transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-500 text-slate-950 font-semibold shadow-[0_0_14px_rgba(6,182,212,0.45)]'
                        : 'bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-slate-200'
                    }`}
                    style={{ padding: '8px 14px' }}
                  >
                    {m.name}
                  </button>
                );
              })}
            </div>

            {/* Elevated Glass Spotlight Card */}
            <div
              className="rounded-2xl bg-slate-900/60 border border-slate-800"
              style={{ padding: '18px', marginBottom: '20px' }}
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <ModuleMetricIcon id={currentModule.id} className="w-4 h-4 shrink-0" />
                  </div>
                  <h3
                    className="text-sm font-semibold"
                    style={{ color: '#ffffff', margin: 0 }}
                  >
                    {currentModule.name}
                  </h3>
                </div>

                <span
                  className="inline-flex items-center gap-1 text-[11px] font-semibold rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 whitespace-nowrap"
                  style={{ padding: '4px 10px' }}
                >
                  {currentModule.metric}
                </span>
              </div>

              <p
                className="text-xs leading-relaxed"
                style={{ color: '#cbd5e1', margin: 0 }}
              >
                {currentModule.highlight}
              </p>
            </div>

            {/* High-Contrast Gradient CTA Button */}
            <div>
              <Link
                href="/erp"
                className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold flex items-center justify-between no-underline shadow-lg shadow-cyan-500/20"
                style={{ padding: '14px 20px' }}
              >
                <span>Explore Practical ERP</span>
                <ArrowRight className="w-4 h-4" />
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
