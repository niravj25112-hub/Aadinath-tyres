import { ArrowUpRight, Check, Clock, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { shopInfo } from '../data/shopInfo';
import { getWhatsAppUrl } from '../utils/whatsapp';

const principles = [
  {
    num: '01',
    title: 'Advice you can understand',
    description: 'Clear explanations about tread, comfort, and safety — without the jargon.',
  },
  {
    num: '02',
    title: 'Attention to the details',
    description: 'From safe machine fitting to that final air-pressure and torque check.',
  },
  {
    num: '03',
    title: 'Your drive comes first',
    description: 'Honest multi-brand options suited to your vehicle, roads, and budget.',
  },
];

const stats = [
  { value: '6', label: 'Authorized Brands' },
  { value: '10-Min', label: 'Quick Fitting' },
  { value: '7 Days', label: 'Open Mon–Sun' },
];

const prepChecklist = [
  'Have your vehicle make and model ready.',
  'Note your tyre size on the sidewall, if you know it.',
  'Tell us about any steering vibration or uneven wear.',
];

export default function About() {
  return (
    <div className="bg-white">
      {/* Top 2-Column Editorial Split — Option A */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Clean Workshop Photo + 3-Stat Bar */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl">
              <img
                src="/workshop-care.jpg"
                alt="Technician inspecting and fitting an alloy wheel at Aadinath Tyres"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Sleek 3-Stat Bar Underneath */}
            <div className="mt-4 grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200/80 bg-surface py-4 text-center">
              {stats.map((stat) => (
                <div key={stat.label} className="px-3">
                  <p className="font-sans text-xl font-extrabold text-navy-dark sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-cool-grey">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 font-mono text-xs uppercase tracking-widest text-cool-grey">
              02 / The details make the difference
            </p>
          </div>

          {/* Right: Editorial Story + Card-Style 01-03 Principles */}
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">
              More Than Just Tyres
            </span>

            <h1 className="mt-3 font-sans text-4xl font-bold leading-tight text-navy-dark sm:text-5xl">
              Proper care.
              <br />
              No <span className="font-display italic">runaround.</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-cool-grey">
              You don&apos;t need to know everything about tyres before you walk in. That&apos;s
              what we&apos;re here for. We explain what your wheels need, help you compare 6
              trusted brands, and focus on getting the job done right.
            </p>

            {/* Card-Style 01 / 02 / 03 Principles */}
            <div className="mt-7 space-y-3">
              {principles.map((item) => (
                <div
                  key={item.num}
                  className="flex items-start gap-4 rounded-xl border border-slate-200/80 border-l-4 border-l-brand-red bg-surface/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
                >
                  <span className="mt-0.5 font-mono text-xs font-bold text-brand-red">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-bold text-navy-dark">{item.title}</h3>
                    <p className="mt-0.5 text-sm text-cool-grey">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Chitri Address & Timings Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-slate-200 bg-surface/50 px-4 py-3 text-xs font-medium text-navy-dark/80">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-brand-red" />
                {shopInfo.address}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-brand-red" />
                {shopInfo.timings}
              </span>
            </div>

            <Link
              to="/services"
              className="mt-6 inline-flex items-center gap-2 border-b-2 border-navy-dark pb-1 text-sm font-bold text-navy-dark transition hover:border-brand-red hover:text-brand-red"
            >
              Get to know our services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bold Contrast Visit-Prep Band */}
      <section className="bg-navy-dark py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6 lg:border-r lg:border-white/15 lg:pr-10">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">
              Let&apos;s Get You Road-Ready
            </span>
            <h2 className="mt-3 font-sans text-4xl font-bold leading-tight text-white sm:text-5xl">
              Pop in.
              <br />
              <span className="font-display italic">Roll out happier.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
              Not sure what your tyres need? Start with a quick message or call — we&apos;ll help
              you work out the right fit before you even visit.
            </p>

            <a
              href={getWhatsAppUrl('Hi Aadinath Tyres, I plan to visit the shop soon.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-red/30 transition hover:bg-brand-red-dark"
            >
              <MessageCircle className="h-4 w-4" />
              Message Us Before Your Visit
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-6">
            <h3 className="font-sans text-2xl font-bold text-white sm:text-3xl">
              A little preparation.
              <br />A better visit.
            </h3>

            <ul className="mt-6 space-y-3.5">
              {prepChecklist.map((tip) => (
                <li key={tip} className="flex items-center gap-3 text-sm text-white/85 sm:text-base">
                  <Check className="h-4 w-4 shrink-0 text-brand-red" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-white/15 pt-5">
              <Link
                to="/faq"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 transition hover:text-brand-red"
              >
                Read common tyre questions &amp; size guide
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
