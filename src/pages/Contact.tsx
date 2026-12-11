import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  MessageSquare,
  Clock,
  Truck,
  CheckCircle,
  AlertCircle,
  Loader2,
  Map,
  Navigation,
} from 'lucide-react';

const businessInfo = {
  name: 'Aadinath Tyres',
  address: 'NH-8, Chitri, Dungarpur, Rajasthan 314011',
  phone: '+91 94140 12345',
  whatsapp: '+91 94140 12345',
  email: 'aadinathtyres@email.com',
  hours: 'Mon–Sat: 9:00 AM – 7:00 PM | Sun: 10:00 AM – 4:00 PM',
  mapsUrl: 'https://maps.google.com/?q=Aadinath+Tyres+Chitri+Dungarpur',
  mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.123456789!2d73.7123!3d23.8456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396f8b123456789%3A0xabcdef123456789!2sAadinath%20Tyres!5e0!3m2!1sen!2sin!4v1234567890',
};

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicle: '',
    service: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');

    // Simulate form submission - in production, this would call your backend
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // For now, show success and provide WhatsApp fallback
    setFormStatus('success');
    setFormData({ name: '', phone: '', vehicle: '', service: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const openWhatsApp = (prefillMessage?: string) => {
    const message = prefillMessage || `Hi Aadinath Tyres, I'm ${formData.name || 'a customer'}. ${formData.message || 'I\'d like to enquire about your services.'}`;
    const url = `https://wa.me/${businessInfo.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const callPhone = () => {
    window.location.href = `tel:${businessInfo.phone.replace(/\D/g, '')}`;
  };

  const openMaps = () => {
    window.open(businessInfo.mapsUrl, '_blank');
  };

  const services = [
    { value: '', label: 'Select Service' },
    { value: 'tyre-fitting', label: 'Tyre Fitting' },
    { value: 'wheel-balancing', label: 'Wheel Balancing' },
    { value: 'wheel-alignment', label: 'Wheel Alignment' },
    { value: 'puncture-repair', label: 'Puncture Repair' },
    { value: 'nitrogen-fill', label: 'Nitrogen Fill' },
    { value: 'valve-replacement', label: 'Valve Replacement' },
    { value: 'tyre-purchase', label: 'New Tyre Purchase' },
    { value: 'other', label: 'Other / General Enquiry' },
  ];

  return (
    <>
      <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <span className="badge-stamp-fg text-sm sm:text-base">CONTACT</span>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-fg tracking-tight">
            Get In Touch
          </h1>
          <p className="mt-3 max-w-xl text-fg-muted font-mono-tech text-sm">
            Walk in. Call. Message. We\'re here.
          </p>
        </div>

        <div className="divider" />

        {/* Quick Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card-util p-5 border-2 border-border relative overflow-hidden group"
          >
            <div className="w-12 h-12 bg-orange/10 border-2 border-orange flex items-center justify-center mb-4 group-hover:bg-orange group-hover:text-white transition-colors">
              <Phone className="w-6 h-6 stroke-[2.5]" strokeWidth={2.5} />
            </div>
            <h3 className="font-bold text-fg">Call Us</h3>
            <p className="mt-1 text-fg-muted text-sm font-mono-tech">
              {businessInfo.phone}
            </p>
            <button
              onClick={callPhone}
              className="mt-4 w-full py-2 bg-fg hover:bg-fg/90 text-white font-medium text-sm transition-colors border-2 border-border"
            >
              Tap to Call
            </button>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="card-util p-5 border-2 border-border relative overflow-hidden group"
          >
            <div className="w-12 h-12 bg-green-600/10 border-2 border-green-600 flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
              <MessageSquare className="w-6 h-6 stroke-[2.5]" strokeWidth={2.5} />
            </div>
            <h3 className="font-bold text-fg">WhatsApp</h3>
            <p className="mt-1 text-fg-muted text-sm font-mono-tech">
              Quick replies
            </p>
            <button
              onClick={() => openWhatsApp()}
              className="mt-4 w-full py-2 bg-green-600 hover:bg-green-600/90 text-white font-medium text-sm transition-colors border-2 border-green-600"
            >
              Chat on WhatsApp
            </button>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card-util p-5 border-2 border-border relative overflow-hidden group"
          >
            <div className="w-12 h-12 bg-blue-600/10 border-2 border-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <MapPin className="w-6 h-6 stroke-[2.5]" strokeWidth={2.5} />
            </div>
            <h3 className="font-bold text-fg">Visit Us</h3>
            <p className="mt-1 text-fg-muted text-sm font-mono-tech leading-snug">
              NH-8, Chitri, Dungarpur<br />Rajasthan 314011
            </p>
            <button
              onClick={openMaps}
              className="mt-4 w-full py-2 bg-blue-600 hover:bg-blue-600/90 text-white font-medium text-sm transition-colors border-2 border-blue-600"
            >
              Get Directions
            </button>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="card-util p-5 border-2 border-border relative overflow-hidden group"
          >
            <div className="w-12 h-12 bg-amber-600/10 border-2 border-amber-600 flex items-center justify-center mb-4 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Clock className="w-6 h-6 stroke-[2.5]" strokeWidth={2.5} />
            </div>
            <h3 className="font-bold text-fg">Hours</h3>
            <p className="mt-1 text-fg-muted text-sm font-mono-tech leading-snug">
              Mon–Sat: 9AM–7PM<br />Sun: 10AM–4PM
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm font-mono-tech text-fg-muted">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span>Open Now</span>
            </div>
          </motion.article>
        </div>

        {/* Main Content: Form + Map */}
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
          {/* Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="card-util border-2 border-border p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-fg">Send Enquiry</h2>
              <span className="badge-stamp-fg text-xs">FORM</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Name & Phone Row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-fg mb-1.5">
                    Name <span className="text-orange">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={formStatus === 'submitting'}
                    className="w-full px-4 py-3 bg-white border-2 border-border focus:border-orange focus:outline-none transition-colors font-mono-tech text-sm placeholder:text-fg-muted/50 disabled:opacity-50"
                    placeholder="Your name"
                    aria-required="true"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-fg mb-1.5">
                    Phone <span className="text-orange">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    disabled={formStatus === 'submitting'}
                    className="w-full px-4 py-3 bg-white border-2 border-border focus:border-orange focus:outline-none transition-colors font-mono-tech text-sm placeholder:text-fg-muted/50 disabled:opacity-50"
                    placeholder="+91 XXXXX XXXXX"
                    aria-required="true"
                  />
                </div>
              </div>

              {/* Vehicle & Service Row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="vehicle" className="block text-sm font-medium text-fg mb-1.5">
                    Vehicle
                  </label>
                  <input
                    type="text"
                    id="vehicle"
                    name="vehicle"
                    value={formData.vehicle}
                    onChange={handleChange}
                    disabled={formStatus === 'submitting'}
                    className="w-full px-4 py-3 bg-white border-2 border-border focus:border-orange focus:outline-none transition-colors font-mono-tech text-sm placeholder:text-fg-muted/50 disabled:opacity-50"
                    placeholder="e.g., Hyundai Creta 2022, Honda Activa"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-fg mb-1.5">
                    Service Needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    disabled={formStatus === 'submitting'}
                    className="w-full px-4 py-3 bg-white border-2 border-border focus:border-orange focus:outline-none transition-colors font-mono-tech text-sm disabled:opacity-50 appearance-none bg-no-repeat bg-right pr-10"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2352525B' stroke-width='2.5'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                      backgroundPosition: 'right 12px center',
                      backgroundSize: '20px',
                    }}
                  >
                    {services.map((svc) => (
                      <option key={svc.value} value={svc.value}>
                        {svc.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-fg mb-1.5">
                  Message <span className="text-orange">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  disabled={formStatus === 'submitting'}
                  className="w-full px-4 py-3 bg-white border-2 border-border focus:border-orange focus:outline-none transition-colors font-mono-tech text-sm placeholder:text-fg-muted/50 disabled:opacity-50 resize-none"
                  placeholder="Describe your requirement — tyre size, service needed, preferred time, etc."
                  aria-required="true"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={formStatus === 'submitting' || formStatus === 'success'}
                className="w-full py-3 bg-orange hover:bg-orange/90 text-white font-bold text-sm sm:text-base transition-colors border-2 border-orange disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {formStatus === 'submitting' && (
                  <Loader2 className="w-5 h-5 animate-spin" strokeWidth={2.5} />
                )}
                {formStatus === 'submitting' ? 'Submitting…' : 'Send Enquiry'}
              </button>

              {/* Form Status Messages */}
              {formStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-600/10 border-2 border-green-600 card-util flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" strokeWidth={2.5} />
                  <div>
                    <p className="font-medium text-green-700">Enquiry sent successfully!</p>
                    <p className="mt-1 text-sm text-green-600 font-mono-tech">
                      We\'ll call you back within 30 minutes. For urgent queries,{' '}
                      <button
                        type="button"
                        onClick={() => openWhatsApp(`Hi, I just submitted an enquiry via the website. My name is ${formData.name}.`)}
                        className="underline hover:text-orange font-medium"
                      >
                        message us on WhatsApp
                      </button>
                      {' '}or call directly.
                    </p>
                  </div>
                </motion.div>
              )}

              {formStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-600/10 border-2 border-red-600 card-util flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" strokeWidth={2.5} />
                  <div>
                    <p className="font-medium text-red-700">Something went wrong</p>
                    <p className="mt-1 text-sm text-red-600 font-mono-tech">
                      Please try again or{' '}
                      <button
                        type="button"
                        onClick={() => openWhatsApp()}
                        className="underline hover:text-orange font-medium"
                      >
                        contact us on WhatsApp
                      </button>
                      {' '}directly.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Note */}
              <p className="text-xs text-fg-muted font-mono-tech text-center">
                No spam. No marketing calls. Just a callback about your tyres.
              </p>
            </form>
          </motion.div>

          {/* Map + Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Google Map */}
            <div className="card-util border-2 border-border overflow-hidden relative aspect-[4/3] min-h-[400px]">
              <iframe
                src={businessInfo.mapsEmbedUrl}
                title="Aadinath Tyres Location"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <button
                onClick={openMaps}
                className="absolute bottom-4 right-4 z-10 px-4 py-2 bg-white/95 hover:bg-white text-fg font-medium text-sm border-2 border-border shadow-lg transition-all backdrop-blur-sm flex items-center gap-2"
                aria-current={false}
              >
                <Navigation className="w-4 h-4" strokeWidth={2.5} />
                Open in Google Maps
              </button>
            </div>

            {/* Location Details */}
            <div className="card-util border-2 border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-fg">Find Us</h3>
                <span className="tag-inspect text-xs">LOCATION</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 bg-black/5 border border-border card-util">
                  <div className="w-10 h-10 bg-orange/10 border-2 border-orange flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-orange" strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="font-medium text-fg">Address</p>
                    <p className="text-fg-muted text-sm font-mono-tech mt-0.5">
                      {businessInfo.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-black/5 border border-border card-util">
                  <div className="w-10 h-10 bg-blue-600/10 border-2 border-blue-600 flex items-center justify-center flex-shrink-0">
                    <Map className="w-5 h-5 text-blue-600" strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="font-medium text-fg">Landmark</p>
                    <p className="text-fg-muted text-sm font-mono-tech mt-0.5">
                      On NH-8 (Mumbai–Delhi Highway), near Chitri Bus Stand. Look for the orange Aadinath Tyres signboard.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-black/5 border border-border card-util">
                  <div className="w-10 h-10 bg-green-600/10 border-2 border-green-600 flex items-center justify-center flex-shrink-0">
                    <Truck className="w-5 h-5 text-green-600" strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="font-medium text-fg">Parking & Access</p>
                    <p className="text-fg-muted text-sm font-mono-tech mt-0.5">
                      Drive-in service bay access. Space for 4-wheelers & 2-wheelers. Easy highway entry/exit.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Strip - Emergency / After Hours */}
      <section className="bg-fg border-y-2 border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 items-center">
            <div className="text-center md:text-left">
              <span className="badge-stamp text-sm">AFTER HOURS</span>
              <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white">
                Emergency Puncture Assist
              </h3>
              <p className="mt-2 text-white/70 font-mono-tech text-sm">
                Stuck on the highway? We\'re 5 mins off NH-8.
              </p>
            </div>
            <div className="border-l-2 border-border pl-6 md:pl-8 text-center md:text-left my-6 md:my-0">
              <p className="text-white/60 font-mono-tech text-sm">Call / WhatsApp</p>
              <p className="text-2xl sm:text-3xl font-bold font-mono-tech text-orange mt-1">
                {businessInfo.phone}
              </p>
            </div>
            <div className="text-center md:text-right flex justify-center md:justify-end">
              <button
                onClick={callPhone}
                className="px-6 py-3 bg-white hover:bg-white/90 text-fg font-bold text-sm border-2 border-white transition-colors"
              >
                <Phone className="w-5 h-5 inline mr-2" strokeWidth={2.5} />
                Call Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}