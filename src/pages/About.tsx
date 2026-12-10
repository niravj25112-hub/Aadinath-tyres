import { ArrowUpRight, Check, Clock, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { shopInfo } from '../data/shopInfo';
import { getWhatsAppUrl } from '../utils/whatsapp';

const principles = [
  {
    num: '01',
    title: 'Advice you can understand',
    description: 'Clear explanations about tread, comfort, and durability — without the jargon.',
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

const prepChecklist = [
  'Have your vehicle make and model ready.',
  'Note your tyre size on the sidewall, if you know it.',
  'Tell us about any steering vibration or uneven wear.',
];

export default function About() {
  return (
    <div className="bg-white">
      {/* Top 2-Column Editorial Split inspired by "Proper care. No runaround." */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Framed Workshop Graphic Card with Offset Red Accent */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Offset Red Accent Frame */}
              <div className="absolute -bottom-3 -left-3 h-full w-full rounded-2xl border-b-4 border-l-4 border-brand-red" />

              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-navy-dark p-8 text-white shadow-xl sm:p-10">
                <img
                  src="/logo-light.png"
                  alt={shopInfo.name}
                  className="h-14 w-auto object-contain"
                />

                <h2 className="mt-6 text-2xl font-bold leading-snug text-white sm:text-3xl">
                  Serving Chitri &amp; Dungarpur with Genuine Tyres &amp; Honest Wheel Care.
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  From everyday two-wheelers and family cars to commercial trucks and farm tractors,
                  Aadinath Tyres brings 6 trusted brands together under one roof.
                </p>

                <div className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-xs text-white/80">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-brand-red" />
                    {shopInfo.address}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-brand-red" />
                    {shopInfo.timings}
                  </p>
                  <p className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-brand-red" />
                    Authorized: MRF • CEAT • Yokohama • Goodyear • JK Tyre • Bridgestone
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-6 font-mono text-xs uppercase tracking-widest text-cool-grey">
              02 / The details make the difference
            </p>
          </div>

          {/* Right: Editorial Story & 01-03 Principles */}
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">
              More Than Just Tyres
            </span>

            <h1 className="mt-3 text-4xl font-bold leading-tight text-navy-dark sm:text-5xl">
              Proper care.
              <br />
              No <span className="italic">runaround.</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-cool-grey">
              You don&apos;t need to know everything about tyres before you walk in. That&apos;s
              what we&apos;re here for. We explain what your wheels need, help you compare trusted
              brands, and focus on getting the job done right.
            </p>

            {/* 01 / 02 / 03 Numbered List */}
            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {principles.map((item) => (
                <div key={item.num} className="flex items-start gap-4 py-4">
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

      {/* Bold Contrast Visit-Prep Band inspired by "Pop in. Roll out happier." */}
      <section className="bg-navy-dark py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left */}
          <div className="lg:col-span-6 lg:border-r lg:border-white/15 lg:pr-10">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-red">
              Let&apos;s Get You Road-Ready
            </span>
            <h2 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Pop in.
              <br />
              <span className="italic">Roll out happier.</span>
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

          {/* Right: Preparation Checklist */}
          <div className="lg:col-span-6">
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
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
