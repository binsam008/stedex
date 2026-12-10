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
  serviceRequired: 'Road Transportation',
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
        badge="Contact & Quotes"
        breadcrumb="Contact"
        title="Let's Plan Your Next"
        highlight="Cargo Movement."
        description="Share your shipment route, timeline, and service needs. Our Bangalore logistics coordinators are ready to assist."
      />

      <section id="quote" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Contact Info + Business Hours + Location Card */}
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <div className="rounded-2xl p-7 sm:p-8 space-y-6 border border-[#172B3A]/10 bg-[#F2F8FC]/65">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF641C]">
                      Contact Information
                    </span>
                    <h2 className="mt-1.5 text-2xl font-bold text-[#172B3A]">
                      Reach the STEDEX Desk
                    </h2>
                  </div>

                  <div className="space-y-3.5">
                    <div className="flex items-start gap-3.5 rounded-xl bg-white p-4 border border-[#172B3A]/8">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FF641C]/12 text-[#FF641C]">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#687783]">
                          Headquarters
                        </p>
                        <p className="text-sm font-bold text-[#172B3A]">
                          {CONTACT_INFO.cityRegion}
                        </p>
                        <p className="mt-0.5 text-xs text-[#687783]">
                          {CONTACT_INFO.streetAddress}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-xl bg-white p-4 border border-[#172B3A]/8">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FF641C]/12 text-[#FF641C]">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#687783]">
                          Phone
                        </p>
                        <p className="text-sm font-semibold text-[#172B3A]">
                          {CONTACT_INFO.phone}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-xl bg-white p-4 border border-[#172B3A]/8">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FF641C]/12 text-[#FF641C]">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#687783]">
                          Email
                        </p>
                        <p className="text-sm font-semibold text-[#172B3A]">
                          {CONTACT_INFO.email}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Business Hours */}
              <Reveal delay={0.08}>
                <div className="rounded-2xl border border-[#172B3A]/10 bg-white p-7 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-5 w-5 text-[#FF641C]" aria-hidden="true" />
                    <h3 className="text-lg font-bold text-[#172B3A]">
                      Business Hours
                    </h3>
                  </div>
                  <div className="divide-y divide-[#172B3A]/8 text-sm">
                    {CONTACT_INFO.businessHours.map((row) => (
                      <div
                        key={row.day}
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-2.5 gap-1"
                      >
                        <span className="font-semibold text-[#172B3A]">{row.day}</span>
                        <span className="text-xs text-[#687783]">{row.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Location Visual */}
              <Reveal delay={0.12}>
                <div className="relative overflow-hidden rounded-2xl border border-[#172B3A]/10 bg-[#F2F8FC]/60 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Navigation className="h-4.5 w-4.5 text-[#FF641C]" aria-hidden="true" />
                      <h3 className="text-sm font-bold text-[#172B3A]">
                        Operations Hub
                      </h3>
                    </div>
                    <span className="text-xs font-semibold text-[#687783]">
                      Karnataka, India
                    </span>
                  </div>

                  <div className="relative h-44 rounded-xl bg-white border border-[#172B3A]/10 overflow-hidden flex items-center justify-center">
                    <svg
                      viewBox="0 0 360 170"
                      className="absolute inset-0 h-full w-full"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path d="M0 40 H360 M0 90 H360 M0 135 H360" stroke="#F2F8FC" strokeWidth="2" />
                      <path d="M70 0 V170 M180 0 V170 M290 0 V170" stroke="#F2F8FC" strokeWidth="2" />
                      <path
                        d="M25 138 C 90 120, 130 60, 180 85 C 235 112, 285 45, 340 35"
                        stroke="#B0D8EB"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M25 138 C 90 120, 130 60, 180 85 C 235 112, 285 45, 340 35"
                        stroke="#FF641C"
                        strokeWidth="2"
                        strokeDasharray="6 8"
                        className="animate-route-dash"
                      />
                    </svg>
                    <div className="relative z-10 flex flex-col items-center text-center px-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF641C] text-white shadow-md ring-4 ring-[#FF641C]/20">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="mt-2 text-xs font-bold text-[#172B3A]">
                        Bangalore, Karnataka, India
                      </p>
                      <p className="text-[11px] text-[#687783]">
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
                <div className="rounded-2xl border border-[#172B3A]/10 bg-white p-7 sm:p-10 shadow-[0_16px_44px_-22px_rgba(23,43,58,0.14)]">
                  <div className="mb-8 border-b border-[#172B3A]/8 pb-6">
                    <div className="flex items-center gap-3">
                      <span className="h-[2px] w-7 bg-[#FF641C]" />
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF641C]">
                        Request a Quote
                      </span>
                    </div>
                    <h2 className="mt-2.5 text-2xl font-bold text-[#172B3A] sm:text-3xl">
                      Logistics Quotation &amp; Enquiry
                    </h2>
                    <p className="mt-1.5 text-sm text-[#687783]">
                      Complete the form below and our team will prepare a tailored transportation or storage proposal.
                    </p>
                  </div>

                  {status.type === 'success' && (
                    <div
                      role="status"
                      className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      <div>
                        <p className="font-semibold">{status.message}</p>
                        {status.referenceId && (
                          <p className="mt-1 text-xs text-emerald-700">
                            Reference ID: <span className="font-bold">{status.referenceId}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {status.type === 'error' && (
                    <div
                      role="alert"
                      className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                      <p className="font-medium">{status.message}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A]"
                        >
                          Full Name <span className="text-[#FF641C]">*</span>
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className={`w-full rounded-xl border px-4 py-3 text-sm text-[#172B3A] placeholder:text-[#687783]/60 focus:outline-none focus:ring-2 transition-all ${
                            errors.fullName
                              ? 'border-red-400 focus:ring-red-200'
                              : 'border-[#172B3A]/15 bg-[#F5F7F9]/60 focus:border-[#FF641C] focus:bg-white focus:ring-[#FF641C]/20'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="companyName"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A]"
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
                          className="w-full rounded-xl border border-[#172B3A]/15 bg-[#F5F7F9]/60 px-4 py-3 text-sm text-[#172B3A] placeholder:text-[#687783]/60 focus:border-[#FF641C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF641C]/20 transition-all"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A]"
                        >
                          Email Address <span className="text-[#FF641C]">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@company.com"
                          className={`w-full rounded-xl border px-4 py-3 text-sm text-[#172B3A] placeholder:text-[#687783]/60 focus:outline-none focus:ring-2 transition-all ${
                            errors.email
                              ? 'border-red-400 focus:ring-red-200'
                              : 'border-[#172B3A]/15 bg-[#F5F7F9]/60 focus:border-[#FF641C] focus:bg-white focus:ring-[#FF641C]/20'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A]"
                        >
                          Phone Number <span className="text-[#FF641C]">*</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98XXX XXXXX"
                          className={`w-full rounded-xl border px-4 py-3 text-sm text-[#172B3A] placeholder:text-[#687783]/60 focus:outline-none focus:ring-2 transition-all ${
                            errors.phone
                              ? 'border-red-400 focus:ring-red-200'
                              : 'border-[#172B3A]/15 bg-[#F5F7F9]/60 focus:border-[#FF641C] focus:bg-white focus:ring-[#FF641C]/20'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="serviceRequired"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A]"
                      >
                        Service Required <span className="text-[#FF641C]">*</span>
                      </label>
                      <select
                        id="serviceRequired"
                        name="serviceRequired"
                        value={formData.serviceRequired}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-[#172B3A]/15 bg-[#F5F7F9]/60 px-4 py-3 text-sm text-[#172B3A] focus:border-[#FF641C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF641C]/20 transition-all"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.serviceRequired && (
                        <p className="mt-1 text-xs text-red-600">{errors.serviceRequired}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="pickupLocation"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A]"
                        >
                          Pickup Location <span className="text-[#FF641C]">*</span>
                        </label>
                        <input
                          id="pickupLocation"
                          name="pickupLocation"
                          type="text"
                          value={formData.pickupLocation}
                          onChange={handleChange}
                          placeholder="e.g. Peenya Industrial Area, Bangalore"
                          className={`w-full rounded-xl border px-4 py-3 text-sm text-[#172B3A] placeholder:text-[#687783]/60 focus:outline-none focus:ring-2 transition-all ${
                            errors.pickupLocation
                              ? 'border-red-400 focus:ring-red-200'
                              : 'border-[#172B3A]/15 bg-[#F5F7F9]/60 focus:border-[#FF641C] focus:bg-white focus:ring-[#FF641C]/20'
                          }`}
                        />
                        {errors.pickupLocation && (
                          <p className="mt-1 text-xs text-red-600">{errors.pickupLocation}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="deliveryLocation"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A]"
                        >
                          Delivery Location <span className="text-[#FF641C]">*</span>
                        </label>
                        <input
                          id="deliveryLocation"
                          name="deliveryLocation"
                          type="text"
                          value={formData.deliveryLocation}
                          onChange={handleChange}
                          placeholder="e.g. Chennai / Hyderabad / Whitefield"
                          className={`w-full rounded-xl border px-4 py-3 text-sm text-[#172B3A] placeholder:text-[#687783]/60 focus:outline-none focus:ring-2 transition-all ${
                            errors.deliveryLocation
                              ? 'border-red-400 focus:ring-red-200'
                              : 'border-[#172B3A]/15 bg-[#F5F7F9]/60 focus:border-[#FF641C] focus:bg-white focus:ring-[#FF641C]/20'
                          }`}
                        />
                        {errors.deliveryLocation && (
                          <p className="mt-1 text-xs text-red-600">{errors.deliveryLocation}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#172B3A]"
                      >
                        Message / Cargo Details <span className="text-[#FF641C]">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share approximate cargo weight, dimensions, preferred dispatch date, or special handling requirements..."
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-[#172B3A] placeholder:text-[#687783]/60 focus:outline-none focus:ring-2 transition-all ${
                          errors.message
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-[#172B3A]/15 bg-[#F5F7F9]/60 focus:border-[#FF641C] focus:bg-white focus:ring-[#FF641C]/20'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <p className="text-xs text-[#687783]">
                        Fields marked with <span className="text-[#FF641C]">*</span> are required.
                      </p>

                      <button
                        type="submit"
                        disabled={status.type === 'loading'}
                        className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FF641C] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(255,100,28,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e85512] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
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
