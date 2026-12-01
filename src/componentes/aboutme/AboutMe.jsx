import React from 'react';
import { HiSparkles, HiBolt, HiCpuChip, HiCodeBracket } from 'react-icons/hi2';

const HIGHLIGHTS = [
  {
    icon: <HiCodeBracket />,
    title: 'Backend that stays up',
    text:
      'FastAPI services on PostgreSQL and Redis, multi-tenant from day one. JWT/2FA, rate limiting, 21,000+ tests run before every merge and Sentry on the other end.',
  },
  {
    icon: <HiSparkles />,
    title: 'Spom Solutions — products shipped and operated',
    text:
      'Spom Bridge (multi-tenant e-invoicing SaaS, 40+ modules, real money moving through it), Cuadra (an unattended tax-portal agent for accounting firms) and Duplicate, a client app on web and iOS.',
  },
  {
    icon: <HiCpuChip />,
    title: 'Integrations nobody wants to touch',
    text:
      "Argentina's tax authority over SOAP — certificate signing, ambiguous errors, no idempotency. Solved with idempotency keys, bounded retries and a reconciliation state machine.",
  },
  {
    icon: <HiBolt />,
    title: 'LLMs where they actually pay off',
    text:
      'Agents that work alone and say when they fail, plus Document AI and OCR with an LLM layer that cut operational time by up to 70% at a pharma distributor.',
  },
];

const STATS = [
  { value: '3', label: 'Products in production at Spom Solutions' },
  { value: '40+', label: 'Domain modules in production' },
  { value: '4,479', label: 'Invoices authorized through Spom Bridge' },
  { value: '21k+', label: 'Automated tests run before every merge' },
];

const AboutMe = () => {
  return (
    <section id="about-me" className="relative py-24">
      <div className="container-narrow">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="section-eyebrow">About me</span>
            <h2 className="section-title">
              I don&apos;t just ship it —{' '}
              <span className="gradient-text">I keep it running</span>
            </h2>

            <p className="mt-6 text-lg text-slate-300 leading-relaxed">
              I&apos;m <span className="text-white font-semibold">Juan Segundo Schmid Aguerre</span>,
              a <span className="text-white font-semibold">backend engineer</span> in Buenos Aires
              working in <span className="text-accent-400 font-medium">Python and FastAPI</span>.
              Most of what I enjoy sits where systems meet the real world: third-party APIs that
              lie to you, data that arrives malformed, and money that has to reconcile at the end
              of the day.
            </p>

            <p className="mt-4 text-slate-400 leading-relaxed">
              My flagship is{' '}
              <a
                href="https://app.spomsolutions.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-400 font-medium underline decoration-accent-400/40 underline-offset-4 hover:decoration-accent-400"
              >
                Spom Bridge
              </a>
              {' '}(app.spomsolutions.com), a multi-tenant e-invoicing SaaS I architected, built
              and still operate on my own — front-end, back-end, database, auth and deploy. It
              talks to{' '}
              <span className="text-slate-200 font-medium">AFIP/ARCA over SOAP</span>, Mercado
              Libre, Tiendanube and Mercado Pago, and it has to be right every time: an invoice
              that fails silently is a legal problem, not a bug report.
            </p>

            <p className="mt-4 text-slate-400 leading-relaxed">
              Today I work full time on{' '}
              <span className="text-slate-200 font-medium">Spom Solutions</span>: Spom Bridge,{' '}
              <span className="text-slate-200 font-medium">Cuadra</span> (an agent that prepares the
              VAT books of an accounting firm&apos;s whole portfolio straight from the tax portal) and{' '}
              <span className="text-slate-200 font-medium">Duplicate</span>, a web and iOS app we
              built for a client. Before that I led automation &amp; AI at{' '}
              <span className="text-slate-200 font-medium">Scienza Argentina</span>, rebuilding the
              pharma document-reception pipeline with Document AI, OCR and an LLM layer, and I was a
              Functional Analyst at{' '}
              <span className="text-slate-200 font-medium">Whirlpool</span>, which is where I
              learned to ask what the business actually needs before writing anything. I work with
              coding agents daily — with the tests and review discipline that makes that safe.
            </p>

            <p className="mt-4 text-slate-400 leading-relaxed">
              I&apos;m looking for <span className="text-white font-semibold">remote backend / AI
              roles</span>. Buenos Aires is GMT-3 — a full overlap with US Eastern business hours.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {STATS.map((s) => (
                <div key={s.label} className="card p-4">
                  <div className="text-2xl font-display font-bold gradient-text">{s.value}</div>
                  <div className="text-xs text-slate-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-br from-brand-500/10 to-accent-500/10 rounded-3xl blur-2xl" />
              <div className="relative grid sm:grid-cols-2 gap-5">
                {HIGHLIGHTS.map((h) => (
                  <div
                    key={h.title}
                    className="card p-6 hover:-translate-y-1 transition duration-300 group"
                  >
                    <div className="w-11 h-11 rounded-xl grid place-items-center bg-gradient-to-br from-brand-500/20 to-accent-500/20 text-accent-400 text-2xl mb-4 group-hover:scale-110 transition">
                      {h.icon}
                    </div>
                    <h3 className="font-display font-semibold text-lg mb-1.5">
                      {h.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{h.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
