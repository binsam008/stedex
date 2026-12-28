import React, { useState, useEffect } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Navigation,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { CONTACT_INFO, SERVICES_DATA } from '../data/siteConfig';
import { submitEnquiry } from '../services/contactApi';

const SERVICE_OPTIONS = [
  ...SERVICES_DATA.map((s) => s.title),
  'Customized Logistics Solutions',
  'General Logistics Enquiry',
];

const INITIAL_FORM = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  serviceRequired: 'Air Freight',
  pickupLocation: '',
  deliveryLocation: '',
  message: '',
};

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const { hash } = useLocation();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '', referenceId: '' });

  useEffect(() => {
    const paramService = searchParams.get('service');
    const paramPickup = searchParams.get('pickup');
    const paramDelivery = searchParams.get('delivery');
    const paramLoad = searchParams.get('load');

    if (paramService || paramPickup || paramDelivery || paramLoad) {
      setFormData((prev) => ({
        ...prev,
        ...(paramService ? { serviceRequired: paramService } : {}),
        ...(paramPickup ? { pickupLocation: paramPickup } : {}),
        ...(paramDelivery ? { deliveryLocation: paramDelivery } : {}),
        ...(paramLoad && !prev.message
          ? { message: `Preferred load format: ${paramLoad}.` }
          : {}),
      }));
    }
  }, [searchParams]);

  useEffect(() => {
    if (hash === '#quote') {
      const el = document.getElementById('quote');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
      }
    }
  }, [hash]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone number is required.';
    } else if (formData.phone.replace(/[^\d]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }
    if (!formData.serviceRequired) nextErrors.serviceRequired = 'Please select a service.';
    if (!formData.pickupLocation.trim()) {
      nextErrors.pickupLocation = 'Pickup location is required.';
    }
    if (!formData.deliveryLocation.trim()) {
      nextErrors.deliveryLocation = 'Delivery location is required.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief description of your shipment (min 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please review the highlighted fields before submitting.',
        referenceId: '',
      });
      return;
    }

    setStatus({ type: 'loading', message: '', referenceId: '' });
    try {
      const res = await submitEnquiry(formData);
      setStatus({
        type: 'success',
        message:
          'Thank you. Your logistics enquiry has been received and our Bangalore operations desk will respond shortly.',
        referenceId: res?.referenceId || '',
      });
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Something went wrong while sending your enquiry. Please try again.',
        referenceId: '',
      });
    }
  };

  return (
    <>
      <PageMeta
        title="Contact STEDEX & Request a Quote | Bangalore Logistics"
        description="Request a logistics quotation or contact the STEDEX Logistics LLP operations team in Bangalore, Karnataka, India."
      />

      <PageHero
        breadcrumb="Contact"
        title="Keep Your Supply Chain"
        highlight="Moving Steadily."
        description="Share where your cargo needs to go and which service you require. Our operations team responds promptly with a clear, seamless plan."
      />

      <section id="quote" className="bg-white dark:bg-[#0B1520] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Frosted Glass Contact Panels */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <div className="glass-card-strong rounded-3xl bg-gradient-to-br from-white to-[#F2F8FC] dark:from-[#13263B] dark:to-[#0F1E2E] p-7 sm:p-8 space-y-5">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#155EEF]">
                      Contact Information
                    </span>
                    <h2 className="mt-1.5 text-2xl font-bold text-[#172B3A] dark:text-white">
                      Reach the STEDEX Desk
                    </h2>
                  </div>

                  <div className="space-y-3.5">
                    <div className="flex items-start gap-3.5 rounded-2xl bg-white/90 dark:bg-[#112030]/95 p-4 border border-[#B0D8EB]/50 dark:border-[#B0D8EB]/20">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#155EEF]/12 dark:bg-[#162C44] text-[#155EEF] dark:text-[#60A5FA]">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#687783] dark:text-[#9BB2C7]">
                          Headquarters
                        </p>
                        <p className="text-sm font-bold text-[#172B3A] dark:text-white">
                          {CONTACT_INFO.cityRegion}
                        </p>
                        <p className="mt-0.5 text-xs text-[#687783] dark:text-[#B8CAE0]">
                          {CONTACT_INFO.streetAddress}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-2xl bg-white/90 dark:bg-[#112030]/95 p-4 border border-[#B0D8EB]/50 dark:border-[#B0D8EB]/20">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#155EEF]/12 dark:bg-[#162C44] text-[#155EEF] dark:text-[#60A5FA]">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#687783] dark:text-[#9BB2C7]">
                          Phone
                        </p>
                        <a
                          href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                          className="text-sm font-semibold text-[#172B3A] dark:text-white transition-colors hover:text-[#155EEF] dark:hover:text-[#60A5FA]"
                        >
                          {CONTACT_INFO.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-2xl bg-white/90 dark:bg-[#112030]/95 p-4 border border-[#B0D8EB]/50 dark:border-[#B0D8EB]/20">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#155EEF]/12 dark:bg-[#162C44] text-[#155EEF] dark:text-[#60A5FA]">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#687783] dark:text-[#9BB2C7]">
                          Email
                        </p>
                        <a
                          href={`mailto:${CONTACT_INFO.email}`}
                          className="text-sm font-semibold text-[#172B3A] dark:text-white transition-colors hover:text-[#155EEF] dark:hover:text-[#60A5FA] break-all"
                        >
                          {CONTACT_INFO.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Business Hours */}
              <Reveal delay={0.08}>
                <div className="glass-card rounded-3xl p-7 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-5 w-5 text-[#155EEF] dark:text-[#60A5FA]" aria-hidden="true" />
                    <h3 className="text-lg font-bold text-[#172B3A] dark:text-white">
                      Business Hours
                    </h3>
                  </div>
                  <div className="divide-y divide-[#B0D8EB]/40 dark:divide-[#B0D8EB]/20 text-sm">
                    {CONTACT_INFO.businessHours.map((row) => (
                      <div
                        key={row.day}
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-2.5 gap-1"
                      >
                        <span className="font-semibold text-[#172B3A] dark:text-white">{row.day}</span>
                        <span className="text-xs text-[#687783] dark:text-[#9BB2C7]">{row.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Location Visual */}
              <Reveal delay={0.12}>
                <div className="glass-card rounded-3xl bg-[#F2F8FC]/70 dark:bg-[#112030]/85 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Navigation className="h-4.5 w-4.5 text-[#155EEF] dark:text-[#60A5FA]" aria-hidden="true" />
                      <h3 className="text-sm font-bold text-[#172B3A] dark:text-white">
                        Operations Hub
                      </h3>
                    </div>
                    <span className="text-xs font-semibold text-[#687783] dark:text-[#9BB2C7]">
                      Karnataka, India
                    </span>
                  </div>

                  <div className="relative h-44 rounded-2xl bg-white dark:bg-[#0B1520] border border-[#B0D8EB]/60 dark:border-[#B0D8EB]/25 overflow-hidden flex items-center justify-center">
                    <svg
                      viewBox="0 0 360 170"
                      className="absolute inset-0 h-full w-full"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path d="M0 40 H360 M0 90 H360 M0 135 H360" className="stroke-[#F2F8FC] dark:stroke-[#172E47]" strokeWidth="2" />
                      <path d="M70 0 V170 M180 0 V170 M290 0 V170" className="stroke-[#F2F8FC] dark:stroke-[#172E47]" strokeWidth="2" />
                      <path
                        d="M25 138 C 90 120, 130 60, 180 85 C 235 112, 285 45, 340 35"
                        className="stroke-[#B0D8EB] dark:stroke-[#2D5073]"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M25 138 C 90 120, 130 60, 180 85 C 235 112, 285 45, 340 35"
                        className="stroke-[#155EEF] dark:stroke-[#60A5FA]"
                        strokeWidth="2"
                        strokeDasharray="6 8"
                      />
                    </svg>
                    <div className="relative z-10 flex flex-col items-center text-center px-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#155EEF] text-white shadow-md ring-4 ring-[#155EEF]/20">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="mt-2 text-xs font-bold text-[#172B3A] dark:text-white">
                        Bangalore, Karnataka, India
                      </p>
                      <p className="text-[11px] text-[#687783] dark:text-[#9BB2C7]">
                        {CONTACT_INFO.coordinatesLabel}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Enquiry / Quote Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.06}>
                <div className="glass-card-strong rounded-3xl p-7 sm:p-10">
                  <div className="mb-8 border-b border-[#B0D8EB]/40 dark:border-[#B0D8EB]/20 pb-6">
                    <h2 className="text-2xl font-bold text-[#172B3A] dark:text-white sm:text-3xl">
                      Logistics Quotation &amp; Enquiry
                    </h2>
                    <p className="mt-1.5 text-sm text-[#687783] dark:text-[#B8CAE0]">
                      Complete the form below and our team will prepare a tailored transportation or storage proposal.
                    </p>
                  </div>

                  {status.type === 'success' && (
                    <div
                      role="status"
                      className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/60 p-4 text-sm text-emerald-900 dark:text-emerald-100"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <div>
                        <p className="font-semibold">{status.message}</p>
                        {status.referenceId && (
                          <p className="mt-1 text-xs text-emerald-700 dark:text-emerald-300">
                            Reference ID: <span className="font-bold">{status.referenceId}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {status.type === 'error' && (
                    <div
                      role="alert"
                      className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-950/60 p-4 text-sm text-red-900 dark:text-red-100"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
                      <p className="font-medium">{status.message}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A] dark:text-[#E2EDF8]"
                        >
                          Full Name <span className="text-[#155EEF] dark:text-[#60A5FA]">*</span>
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className={`w-full rounded-xl border px-4 py-3 text-sm text-[#172B3A] dark:text-white placeholder:text-[#687783]/60 dark:placeholder:text-[#9BB2C7]/60 focus:outline-none focus:ring-2 transition-all ${
                            errors.fullName
                              ? 'border-red-400 dark:border-red-500/70 dark:bg-red-950/20 focus:ring-red-200 dark:focus:ring-red-500/20'
                              : 'border-[#B0D8EB] dark:border-[#B0D8EB]/25 bg-[#F2F8FC]/40 dark:bg-[#0E1B2B] focus:border-[#155EEF] dark:focus:border-[#60A5FA] focus:bg-white dark:focus:bg-[#13253B] focus:ring-[#155EEF]/20 dark:focus:ring-[#60A5FA]/20'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="companyName"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A] dark:text-[#E2EDF8]"
                        >
                          Company Name
                        </label>
                        <input
                          id="companyName"
                          name="companyName"
                          type="text"
                          value={formData.companyName}
                          onChange={handleChange}
                          placeholder="Business / organization name"
                          className="w-full rounded-xl border border-[#B0D8EB] bg-[#F2F8FC]/40 px-4 py-3 text-sm text-[#172B3A] dark:border-[#B0D8EB]/25 dark:bg-[#0E1B2B] dark:text-white placeholder:text-[#687783]/60 dark:placeholder:text-[#9BB2C7]/60 focus:border-[#155EEF] dark:focus:border-[#60A5FA] focus:bg-white dark:focus:bg-[#13253B] focus:outline-none focus:ring-2 focus:ring-[#155EEF]/20 dark:focus:ring-[#60A5FA]/20 transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A] dark:text-[#E2EDF8]"
                        >
                          Email Address <span className="text-[#155EEF] dark:text-[#60A5FA]">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@company.com"
                          className={`w-full rounded-xl border px-4 py-3 text-sm text-[#172B3A] dark:text-white placeholder:text-[#687783]/60 dark:placeholder:text-[#9BB2C7]/60 focus:outline-none focus:ring-2 transition-all ${
                            errors.email
                              ? 'border-red-400 dark:border-red-500/70 dark:bg-red-950/20 focus:ring-red-200 dark:focus:ring-red-500/20'
                              : 'border-[#B0D8EB] dark:border-[#B0D8EB]/25 bg-[#F2F8FC]/40 dark:bg-[#0E1B2B] focus:border-[#155EEF] dark:focus:border-[#60A5FA] focus:bg-white dark:focus:bg-[#13253B] focus:ring-[#155EEF]/20 dark:focus:ring-[#60A5FA]/20'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A] dark:text-[#E2EDF8]"
                        >
                          Phone Number <span className="text-[#155EEF] dark:text-[#60A5FA]">*</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98XXX XXXXX"
                          className={`w-full rounded-xl border px-4 py-3 text-sm text-[#172B3A] dark:text-white placeholder:text-[#687783]/60 dark:placeholder:text-[#9BB2C7]/60 focus:outline-none focus:ring-2 transition-all ${
                            errors.phone
                              ? 'border-red-400 dark:border-red-500/70 dark:bg-red-950/20 focus:ring-red-200 dark:focus:ring-red-500/20'
                              : 'border-[#B0D8EB] dark:border-[#B0D8EB]/25 bg-[#F2F8FC]/40 dark:bg-[#0E1B2B] focus:border-[#155EEF] dark:focus:border-[#60A5FA] focus:bg-white dark:focus:bg-[#13253B] focus:ring-[#155EEF]/20 dark:focus:ring-[#60A5FA]/20'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="serviceRequired"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A] dark:text-[#E2EDF8]"
                      >
                        Service Required <span className="text-[#155EEF] dark:text-[#60A5FA]">*</span>
                      </label>
                      <select
                        id="serviceRequired"
                        name="serviceRequired"
                        value={formData.serviceRequired}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-[#B0D8EB] dark:border-[#B0D8EB]/25 bg-[#F2F8FC]/40 dark:bg-[#0E1B2B] px-4 py-3 text-sm text-[#172B3A] dark:text-white focus:border-[#155EEF] dark:focus:border-[#60A5FA] focus:bg-white dark:focus:bg-[#13253B] focus:outline-none focus:ring-2 focus:ring-[#155EEF]/20 dark:focus:ring-[#60A5FA]/20 transition-all"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.serviceRequired && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.serviceRequired}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="pickupLocation"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A] dark:text-[#E2EDF8]"
                        >
                          Pickup Location <span className="text-[#155EEF] dark:text-[#60A5FA]">*</span>
                        </label>
                        <input
                          id="pickupLocation"
                          name="pickupLocation"
                          type="text"
                          value={formData.pickupLocation}
                          onChange={handleChange}
                          placeholder="e.g. Origin Warehouse / Industrial Hub, Bangalore"
                          className={`w-full rounded-xl border px-4 py-3 text-sm text-[#172B3A] dark:text-white placeholder:text-[#687783]/60 dark:placeholder:text-[#9BB2C7]/60 focus:outline-none focus:ring-2 transition-all ${
                            errors.pickupLocation
                              ? 'border-red-400 dark:border-red-500/70 dark:bg-red-950/20 focus:ring-red-200 dark:focus:ring-red-500/20'
                              : 'border-[#B0D8EB] dark:border-[#B0D8EB]/25 bg-[#F2F8FC]/40 dark:bg-[#0E1B2B] focus:border-[#155EEF] dark:focus:border-[#60A5FA] focus:bg-white dark:focus:bg-[#13253B] focus:ring-[#155EEF]/20 dark:focus:ring-[#60A5FA]/20'
                          }`}
                        />
                        {errors.pickupLocation && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.pickupLocation}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="deliveryLocation"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A] dark:text-[#E2EDF8]"
                        >
                          Delivery Location <span className="text-[#155EEF] dark:text-[#60A5FA]">*</span>
                        </label>
                        <input
                          id="deliveryLocation"
                          name="deliveryLocation"
                          type="text"
                          value={formData.deliveryLocation}
                          onChange={handleChange}
                          placeholder="e.g. Destination Port / Commercial Hub / City"
                          className={`w-full rounded-xl border px-4 py-3 text-sm text-[#172B3A] dark:text-white placeholder:text-[#687783]/60 dark:placeholder:text-[#9BB2C7]/60 focus:outline-none focus:ring-2 transition-all ${
                            errors.deliveryLocation
                              ? 'border-red-400 dark:border-red-500/70 dark:bg-red-950/20 focus:ring-red-200 dark:focus:ring-red-500/20'
                              : 'border-[#B0D8EB] dark:border-[#B0D8EB]/25 bg-[#F2F8FC]/40 dark:bg-[#0E1B2B] focus:border-[#155EEF] dark:focus:border-[#60A5FA] focus:bg-white dark:focus:bg-[#13253B] focus:ring-[#155EEF]/20 dark:focus:ring-[#60A5FA]/20'
                          }`}
                        />
                        {errors.deliveryLocation && (
                          <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.deliveryLocation}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A] dark:text-[#E2EDF8]"
                      >
                        Message / Cargo Details <span className="text-[#155EEF] dark:text-[#60A5FA]">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share approximate cargo weight, dimensions, preferred dispatch date, or special handling requirements..."
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-[#172B3A] dark:text-white placeholder:text-[#687783]/60 dark:placeholder:text-[#9BB2C7]/60 focus:outline-none focus:ring-2 transition-all ${
                          errors.message
                            ? 'border-red-400 dark:border-red-500/70 dark:bg-red-950/20 focus:ring-red-200 dark:focus:ring-red-500/20'
                            : 'border-[#B0D8EB] dark:border-[#B0D8EB]/25 bg-[#F2F8FC]/40 dark:bg-[#0E1B2B] focus:border-[#155EEF] dark:focus:border-[#60A5FA] focus:bg-white dark:focus:bg-[#13253B] focus:ring-[#155EEF]/20 dark:focus:ring-[#60A5FA]/20'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <p className="text-xs text-[#687783] dark:text-[#9BB2C7]">
                        Fields marked with <span className="text-[#155EEF] dark:text-[#60A5FA]">*</span> are required.
                      </p>

                      <button
                        type="submit"
                        disabled={status.type === 'loading'}
                        className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#155EEF] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(21,94,239,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0E46BA] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
                      >
                        {status.type === 'loading' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>Submitting Enquiry...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Enquiry</span>
                            <Send className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
