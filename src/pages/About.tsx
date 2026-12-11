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
    <div className="bg-bg">
      {/* Top 2-Column Editorial Split — utilitarian frame */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Clean Workshop Photo + 3-Stat Bar */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border-2 border-border bg-white">
              <img
                src="/workshop-care.jpg"
                alt="Technician inspecting and fitting an alloy wheel at Aadinath Tyres"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>

            {/* 3-Stat Bar — utilitarian card */}
            <div className="mt-4 grid grid-cols-3 divide-x divide-border rounded-lg border-2 border-border bg-white py-4 text-center">
              {stats.map((stat) => (
                <div key={stat.label} className="px-3">
                  <p className="text-xl font-extrabold text-fg sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-fg-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 font-mono-tech text-xs uppercase tracking-widest text-fg-muted">
              02 / The details make the difference
            </p>
          </div>

          {/* Right: Editorial Story + Stamped Principles */}
          <div className="lg:col-span-6">
            <span className="text-xs font-medium uppercase tracking-wider text-orange">
              More Than Just Tyres
            </span>

            <h1 className="mt-3 text-4xl font-bold leading-tight text-fg sm:text-5xl">
              Proper care.
              <br />
              No <span className="italic text-fg-muted">runaround.</span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              You don&apos;t need to know everything about tyres before you walk in. That&apos;s
              what we&apos;re here for. We explain what your wheels need, help you compare 6
              trusted brands, and focus on getting the job done right.
            </p>

            {/* Stamped Principles — inspection tag style */}
            <div className="mt-7 space-y-3">
              {principles.map((item) => (
                <div
                  key={item.num}
                  className="flex items-start gap-4 rounded-lg border-2 border-border bg-white p-4 transition-all duration-200 hover:border-orange hover:-translate-y-0.5"
                >
                  <span className="mt-0.5 font-mono-tech text-xs font-bold text-orange">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-semibold text-fg">{item.title}</h3>
                    <p className="mt-0.5 text-sm text-fg-muted">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Chitri Address & Timings Strip — utilitarian card */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-lg border-2 border-border bg-white px-4 py-3 text-xs font-medium text-fg">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-orange" />
                {shopInfo.address}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-orange" />
                {shopInfo.timings}
              </span>
            </div>

            <Link
              to="/services"
              className="mt-6 inline-flex items-center gap-2 border-b-2 border-fg pb-1 text-sm font-semibold text-fg transition hover:border-orange hover:text-orange"
            >
              Get to know our services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bold Contrast Visit-Prep Band — utilitarian dark card */}
      <section className="bg-fg py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6 lg:border-r lg:border-border lg:pr-10">
            <span className="text-xs font-medium uppercase tracking-wider text-orange">
              Let&apos;s Get You Road-Ready
            </span>
            <h2 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Pop in.
              <br />
              <span className="italic text-white/70">Roll out happier.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
              Not sure what your tyres need? Start with a quick message or call — we&apos;ll help
              you work out the right fit before you even visit.
            </p>

            <a
              href={getWhatsAppUrl('Hi Aadinath Tyres, I plan to visit the shop soon.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-orange px-6 py-3.5 text-sm font-bold text-white transition hover:bg-orange/90"
            >
              <MessageCircle className="h-4 w-4" />
              Message Us Before Your Visit
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-6 card-util p-6 lg:pl-10">
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              A little preparation.
              <br />A better visit.
            </h3>

            <ul className="mt-6 space-y-3.5">
              {prepChecklist.map((tip) => (
                <li key={tip} className="flex items-center gap-3 text-sm text-white/85 sm:text-base">
                  <Check className="h-4 w-4 shrink-0 text-orange" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-border pt-5">
              <Link
                to="/faq"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 transition hover:text-orange"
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
