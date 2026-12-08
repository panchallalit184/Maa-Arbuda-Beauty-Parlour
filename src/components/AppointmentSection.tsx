import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {
  PREFERRED_TIME_SLOTS,
  SALON_CONFIG,
  SALON_SERVICES,
  buildWhatsAppUrl,
  getValidPhoneDigits,
} from '../config/salonConfig';

interface AppointmentSectionProps {
  preselectedService: string;
}

interface BookingFormState {
  customerName: string;
  mobileNumber: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

interface FormErrors {
  customerName?: string;
  mobileNumber?: string;
  service?: string;
  preferredDate?: string;
  preferredTime?: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function AppointmentSection({ preselectedService }: AppointmentSectionProps) {
  const [formData, setFormData] = useState<BookingFormState>({
    customerName: '',
    mobileNumber: '',
    service: preselectedService || 'Bridal Makeup',
    preferredDate: '',
    preferredTime: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<BookingFormState | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
      setSubmittedEnquiry(null);
    }
  }, [preselectedService]);

  const todayIso = getTodayIsoDate();
  const hasConfiguredWhatsApp = getValidPhoneDigits(SALON_CONFIG.whatsappNumber) !== null;

  const validate = (data: BookingFormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.customerName.trim() || data.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name (at least 2 characters).';
    }

    const phoneDigits = data.mobileNumber.replace(/\D/g, '');
    if (!phoneDigits || phoneDigits.length < 10 || phoneDigits.length > 15) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }

    if (!data.service) {
      nextErrors.service = 'Please select the beauty service you would like to enquire about.';
    }

    if (!data.preferredDate) {
      nextErrors.preferredDate = 'Please choose your preferred appointment date.';
    } else if (data.preferredDate < todayIso) {
      nextErrors.preferredDate = 'Please select today or a future date.';
    }

    if (!data.preferredTime) {
      nextErrors.preferredTime = 'Please select a preferred time slot.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmittedEnquiry({ ...formData });
    }
  };

  const handleFieldChange = <K extends keyof BookingFormState>(
    field: K,
    value: BookingFormState[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleReset = () => {
    setSubmittedEnquiry(null);
    setFormData({
      customerName: '',
      mobileNumber: '',
      service: preselectedService || 'Bridal Makeup',
      preferredDate: '',
      preferredTime: '',
      message: '',
    });
    setErrors({});
  };

  const buildEnquiryMessage = (data: BookingFormState) => {
    const lines = [
      `Hello ${SALON_CONFIG.businessName},`,
      `I would like to enquire about an appointment:`,
      `• Name: ${data.customerName.trim()}`,
      `• Mobile: ${data.mobileNumber.trim()}`,
      `• Service: ${data.service}`,
      `• Preferred Date: ${data.preferredDate}`,
      `• Preferred Time: ${data.preferredTime}`,
    ];
    if (data.message.trim()) {
      lines.push(`• Message: ${data.message.trim()}`);
    }
    return lines.join('\n');
  };

  const generalWhatsAppUrl = buildWhatsAppUrl(SALON_CONFIG.defaultWhatsAppMessage);

  return (
    <section id="booking" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Booking guidance column */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B53E72] mb-2.5">
              Appointment Enquiry
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#292329] leading-tight">
              Plan Your Visit With Us
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5C525C]">
              Share your preferred service, date, and time below. Our team will get back to you
              personally to discuss availability, bridal consultations, and pricing.
            </p>

            <div className="mt-8 space-y-5 pt-7 border-t border-[#F0DCE5]">
              <div className="flex items-start gap-3.5">
                <Calendar className="w-5 h-5 text-[#D85B91] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-semibold text-[#292329]">
                    Bridal &amp; Wedding Dates
                  </h3>
                  <p className="text-sm text-[#5C525C] mt-0.5 leading-relaxed">
                    For bridal makeup, engagement, and mehndi dates, we recommend sending an enquiry
                    early so we can dedicate full time to your ceremony.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#D85B91] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-base font-semibold text-[#292329]">
                    Personal Confirmation
                  </h3>
                  <p className="text-sm text-[#5C525C] mt-0.5 leading-relaxed">
                    Submitting this form prepares your appointment enquiry. Your time slot is
                    finalized once confirmed directly via phone call or WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-5 rounded-2xl bg-[#FFF5F8] border border-[#F0DCE5]">
              <p className="text-sm font-semibold text-[#292329]">Prefer messaging directly?</p>
              <p className="text-xs sm:text-sm text-[#5C525C] mt-1 leading-relaxed">
                Send a quick appointment enquiry on WhatsApp for service availability and bridal
                details.
              </p>
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#D85B91] text-[#B53E72] hover:text-white border border-[#E5C5D4] hover:border-[#D85B91] text-sm font-medium transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
              {!hasConfiguredWhatsApp && (
                <p className="mt-2.5 text-xs text-[#8B7D8B]">
                  Note: Update <code className="text-[#B53E72]">whatsappNumber</code> in{' '}
                  <code className="text-[#B53E72]">src/config/salonConfig.ts</code> to route
                  messages directly to your parlour number.
                </p>
              )}
            </div>
          </div>

          {/* Interactive form column */}
          <div className="lg:col-span-7">
            <div className="bg-[#FFF5F8] rounded-3xl border border-[#F0DCE5] p-6 sm:p-8 lg:p-10">
              {submittedEnquiry ? (
                <div role="status" aria-live="polite" className="bg-white rounded-2xl border border-[#F0DCE5] p-6 sm:p-8">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="w-6 h-6 text-[#B53E72] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#292329]">
                        Appointment Enquiry Prepared
                      </h3>
                      <p className="mt-1.5 text-sm text-[#5C525C] leading-relaxed">
                        Thank you, <span className="font-semibold text-[#292329]">{submittedEnquiry.customerName}</span>.
                        Your request details have been recorded below. Please note that this is an
                        enquiry—your booking is not automatically confirmed until our parlour team
                        confirms your slot by phone or WhatsApp.
                      </p>
                    </div>
                  </div>

                  {/* Summary list */}
                  <dl className="mt-6 pt-5 border-t border-[#F4E6EC] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-xs text-[#8B7D8B]">Customer Name</dt>
                      <dd className="font-medium text-[#292329] mt-0.5">
                        {submittedEnquiry.customerName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#8B7D8B]">Mobile Number</dt>
                      <dd className="font-medium text-[#292329] tabular-nums mt-0.5">
                        {submittedEnquiry.mobileNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#8B7D8B]">Selected Service</dt>
                      <dd className="font-medium text-[#292329] mt-0.5">
                        {submittedEnquiry.service}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#8B7D8B]">Preferred Date &amp; Time</dt>
                      <dd className="font-medium text-[#292329] tabular-nums mt-0.5">
                        {submittedEnquiry.preferredDate} · {submittedEnquiry.preferredTime}
                      </dd>
                    </div>
                    {submittedEnquiry.message.trim() && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[#8B7D8B]">Additional Message</dt>
                        <dd className="text-[#5C525C] mt-0.5 leading-relaxed">
                          {submittedEnquiry.message}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(buildEnquiryMessage(submittedEnquiry))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D85B91] hover:bg-[#B53E72] text-white text-sm font-medium transition-colors min-h-[44px]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Send Enquiry via WhatsApp
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#FFF5F8] hover:bg-[#FCE7F0] text-[#292329] border border-[#F0DCE5] text-sm font-medium transition-colors min-h-[44px]"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Customer Name */}
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-medium text-[#292329] mb-1.5"
                      >
                        Customer Name <span className="text-[#B53E72]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Enter your full name"
                        value={formData.customerName}
                        onChange={(e) => handleFieldChange('customerName', e.target.value)}
                        aria-invalid={Boolean(errors.customerName)}
                        aria-describedby={errors.customerName ? 'error-name' : undefined}
                        className={`w-full rounded-xl bg-white px-4 py-3 text-sm text-[#292329] placeholder:text-[#9A8D9A] border transition-colors min-h-[46px] ${
                          errors.customerName
                            ? 'border-[#B91C1C]'
                            : 'border-[#E7CED9] focus:border-[#D85B91]'
                        }`}
                      />
                      {errors.customerName && (
                        <p
                          id="error-name"
                          className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.customerName}</span>
                        </p>
                      )}
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <label
                        htmlFor="booking-mobile"
                        className="block text-sm font-medium text-[#292329] mb-1.5"
                      >
                        Mobile Number <span className="text-[#B53E72]">*</span>
                      </label>
                      <input
                        id="booking-mobile"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="10-digit mobile number"
                        value={formData.mobileNumber}
                        onChange={(e) => handleFieldChange('mobileNumber', e.target.value)}
                        aria-invalid={Boolean(errors.mobileNumber)}
                        aria-describedby={errors.mobileNumber ? 'error-mobile' : undefined}
                        className={`w-full rounded-xl bg-white px-4 py-3 text-sm text-[#292329] placeholder:text-[#9A8D9A] border transition-colors min-h-[46px] tabular-nums ${
                          errors.mobileNumber
                            ? 'border-[#B91C1C]'
                            : 'border-[#E7CED9] focus:border-[#D85B91]'
                        }`}
                      />
                      {errors.mobileNumber && (
                        <p
                          id="error-mobile"
                          className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.mobileNumber}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Select Service */}
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-sm font-medium text-[#292329] mb-1.5"
                    >
                      Select Service <span className="text-[#B53E72]">*</span>
                    </label>
                    <select
                      id="booking-service"
                      value={formData.service}
                      onChange={(e) => handleFieldChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={`w-full rounded-xl bg-white px-4 py-3 text-sm text-[#292329] border transition-colors min-h-[46px] ${
                        errors.service
                          ? 'border-[#B91C1C]'
                          : 'border-[#E7CED9] focus:border-[#D85B91]'
                      }`}
                    >
                      <option value="">Choose a service</option>
                      {SALON_SERVICES.map((service) => (
                        <option key={service.id} value={service.name}>
                          {service.name} ({service.category})
                        </option>
                      ))}
                      <option value="Complete Bridal Package Enquiry">
                        Complete Bridal Package Enquiry
                      </option>
                    </select>
                    {errors.service && (
                      <p
                        id="error-service"
                        className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1.5"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-medium text-[#292329] mb-1.5"
                      >
                        Preferred Date <span className="text-[#B53E72]">*</span>
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={todayIso}
                        value={formData.preferredDate}
                        onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={errors.preferredDate ? 'error-date' : undefined}
                        className={`w-full rounded-xl bg-white px-4 py-3 text-sm text-[#292329] border transition-colors min-h-[46px] tabular-nums ${
                          errors.preferredDate
                            ? 'border-[#B91C1C]'
                            : 'border-[#E7CED9] focus:border-[#D85B91]'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p
                          id="error-date"
                          className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-sm font-medium text-[#292329] mb-1.5"
                      >
                        Preferred Time <span className="text-[#B53E72]">*</span>
                      </label>
                      <select
                        id="booking-time"
                        value={formData.preferredTime}
                        onChange={(e) => handleFieldChange('preferredTime', e.target.value)}
                        aria-invalid={Boolean(errors.preferredTime)}
                        aria-describedby={errors.preferredTime ? 'error-time' : undefined}
                        className={`w-full rounded-xl bg-white px-4 py-3 text-sm text-[#292329] border transition-colors min-h-[46px] ${
                          errors.preferredTime
                            ? 'border-[#B91C1C]'
                            : 'border-[#E7CED9] focus:border-[#D85B91]'
                        }`}
                      >
                        <option value="">Choose preferred time</option>
                        {PREFERRED_TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <p
                          id="error-time"
                          className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.preferredTime}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Additional Message */}
                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-sm font-medium text-[#292329] mb-1.5"
                    >
                      Additional Message <span className="text-xs font-normal text-[#8B7D8B]">(Optional)</span>
                    </label>
                    <textarea
                      id="booking-message"
                      rows={3}
                      placeholder="Share event details, number of people, skin preferences, or questions..."
                      value={formData.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      className="w-full rounded-xl bg-white px-4 py-3 text-sm text-[#292329] placeholder:text-[#9A8D9A] border border-[#E7CED9] focus:border-[#D85B91] transition-colors resize-y"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#D85B91] hover:bg-[#B53E72] text-white text-sm sm:text-base font-medium transition-colors duration-150 shadow-sm min-h-[48px] whitespace-nowrap"
                    >
                      Submit Appointment
                    </button>
                    <p className="text-xs text-[#5C525C] max-w-xs leading-relaxed">
                      Enquiry request only — our salon team confirms appointment availability
                      directly with you.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
