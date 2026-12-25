const faqs = [
  {
    q: 'What does Knoweb do?',
    a: 'Knoweb is a software company based in Galle, Sri Lanka. It builds custom software, websites, e-commerce stores and ERP systems, and runs its own cloud products: PirisaHR, Ginum, Thanayama, Anawuma and Wewili.',
  },
  {
    q: 'Does Knoweb work with clients outside Sri Lanka?',
    a: 'Yes. Discovery, demonstrations, delivery and support can all be handled online, so clients in any country can work with Knoweb.',
  },
  {
    q: 'My developer has disappeared. Can Knoweb take over my website or software?',
    a: 'Yes. Knoweb takes over existing websites and software after a technical assessment. We need access to the hosting, domain and source code. Work starts once the scope is agreed.',
  },
  {
    q: 'How long does a custom software project take?',
    a: 'Discovery, solution fit and a proposal usually take the first three to four weeks. Implementation then typically takes two to eight weeks, depending on scope.',
  },
  {
    q: 'Should I choose a ready-made SaaS product or custom software?',
    a: 'Choose SaaS when your process is standard, such as payroll, accounting or hotel bookings. Choose custom software when your workflow is unusual or must connect to other systems.',
  },
  {
    q: 'How do I get a quote?',
    a: 'Send the contact form, WhatsApp +94 71 110 2102 or email info@knowebsolutions.com with what you need. We reply within one business day.',
  },
];

export default function ServicesFaq() {
  return (
    <section style={{ background: 'var(--bg-surface)', padding: '72px 0' }}>
      <div className="container-max" style={{ maxWidth: '860px' }}>
        <h2 className="kw-heading" style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', fontWeight: 700, marginBottom: '32px' }}>
          Common questions
        </h2>
        {faqs.map((faq) => (
          <div key={faq.q} style={{ borderTop: '1px solid var(--border)', padding: '22px 0' }}>
            <h3 className="kw-heading" style={{ fontSize: '1.08rem', fontWeight: 600, marginBottom: '8px' }}>
              {faq.q}
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>{faq.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
