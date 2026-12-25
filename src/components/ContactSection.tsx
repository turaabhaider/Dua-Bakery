import React, { useState } from "react";
import { Mail, Phone, CheckCircle2, ExternalLink } from "lucide-react";
import { CONTACT_INFO } from "../data/bakeryData";
import { InstagramIcon, FacebookIcon } from "./SocialIcons";

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dessertType: "",
    eventDate: "",
    guests: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [lastMailtoUrl, setLastMailtoUrl] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const buildEmailPayload = () => {
    const subject = `Custom Order Inquiry: ${
      formData.dessertType || "Dua Bakery Treats"
    } — ${formData.name || "Guest"}`;

    const bodyLines = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      `Type of Dessert: ${formData.dessertType || "Not specified"}`,
      `Event Date: ${formData.eventDate || "Not specified"}`,
      `Number of Guests: ${formData.guests || "Not specified"}`,
      "",
      "Message / Special Requests:",
      formData.message || "None",
    ];

    return { subject, body: bodyLines.join("\n") };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { subject, body } = buildEmailPayload();

    const mailtoUrl = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setLastMailtoUrl(mailtoUrl);
    setSubmitted(true);

    // Open user's default email app without any backend
    window.location.href = mailtoUrl;
  };

  const openGmailCompose = () => {
    const { subject, body } = buildEmailPayload();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      CONTACT_INFO.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-[0.22em] text-[#A66A91] font-semibold">
              Custom Orders &amp; Inquiries
            </span>
            <h2 className="text-4xl sm:text-5xl font-semibold text-[#51324F]">
              Let&apos;s Make Something Sweet.
            </h2>
            <p className="text-base text-[#59443B]/85 leading-relaxed">
              Planning a celebration or craving something special? Get in touch
              with Dua Bakery to discuss your dessert ideas and custom order
              inquiries.
            </p>

            <div className="space-y-4 pt-4">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/80 border border-[#E8D8C5] hover:border-[#A66A91] transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E9DDF5] text-[#51324F] flex items-center justify-center group-hover:bg-[#51324F] group-hover:text-[#FFF8F0] transition-colors">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A66A91] font-semibold">
                    Phone
                  </p>
                  <p className="text-base font-medium text-[#51324F]">
                    {CONTACT_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.emailHref}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/80 border border-[#E8D8C5] hover:border-[#A66A91] transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#E9DDF5] text-[#51324F] flex items-center justify-center group-hover:bg-[#51324F] group-hover:text-[#FFF8F0] transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A66A91] font-semibold">
                    Email
                  </p>
                  <p className="text-base font-medium text-[#51324F]">
                    {CONTACT_INFO.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#E9DDF5] text-[#51324F] text-sm font-medium hover:bg-[#51324F] hover:text-[#FFF8F0] transition-colors"
                >
                  <InstagramIcon size={16} />
                  {CONTACT_INFO.instagramHandle}
                </a>
                <a
                  href={CONTACT_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#E9DDF5] text-[#51324F] text-sm font-medium hover:bg-[#51324F] hover:text-[#FFF8F0] transition-colors"
                >
                  <FacebookIcon size={16} />
                  {CONTACT_INFO.facebookName}
                </a>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] bg-white/90 border border-[#E8D8C5] shadow-card p-6 sm:p-10">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#E9DDF5] text-[#51324F] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={30} />
                  </div>
                  <h3 className="text-3xl font-semibold text-[#51324F]">
                    Opening Your Email Draft
                  </h3>
                  <p className="text-sm text-[#59443B]/85 max-w-md mx-auto">
                    Your inquiry details for{" "}
                    <strong className="text-[#51324F]">
                      {CONTACT_INFO.email}
                    </strong>{" "}
                    have been prepared. If your mail app didn&apos;t open
                    automatically, use one of the buttons below:
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    {lastMailtoUrl && (
                      <a
                        href={lastMailtoUrl}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#51324F] text-[#FFF8F0] text-sm font-medium hover:bg-[#A66A91] transition-colors"
                      >
                        <Mail size={16} />
                        Open Default Mail App
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={openGmailCompose}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E9DDF5] text-[#51324F] text-sm font-medium hover:bg-[#A66A91] hover:text-[#FFF8F0] transition-colors"
                    >
                      <ExternalLink size={16} />
                      Open in Gmail
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-6 py-2.5 rounded-full border border-[#51324F]/30 text-sm font-medium text-[#51324F] hover:bg-[#E9DDF5] transition-colors"
                  >
                    Edit / Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#51324F] mb-1.5">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF8F0] border border-[#E8D8C5] text-sm text-[#59443B] focus:outline-none focus:ring-2 focus:ring-[#A66A91]/40 focus:border-[#A66A91]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#51324F] mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF8F0] border border-[#E8D8C5] text-sm text-[#59443B] focus:outline-none focus:ring-2 focus:ring-[#A66A91]/40 focus:border-[#A66A91]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#51324F] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="614-000-0000"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF8F0] border border-[#E8D8C5] text-sm text-[#59443B] focus:outline-none focus:ring-2 focus:ring-[#A66A91]/40 focus:border-[#A66A91]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#51324F] mb-1.5">
                        Type of Dessert *
                      </label>
                      <select
                        name="dessertType"
                        required
                        value={formData.dessertType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF8F0] border border-[#E8D8C5] text-sm text-[#59443B] focus:outline-none focus:ring-2 focus:ring-[#A66A91]/40 focus:border-[#A66A91]"
                      >
                        <option value="">Select a dessert</option>
                        <option value="Custom Cheesecake">Custom Cheesecake</option>
                        <option value="Ube Cheesecake">Ube Cheesecake</option>
                        <option value="Traditional Albanian Desserts">
                          Traditional Albanian Desserts
                        </option>
                        <option value="Greek Desserts">Greek Desserts</option>
                        <option value="Custom Cake">Custom Cake</option>
                        <option value="Mini Pastries">Mini Pastries</option>
                        <option value="Other / Assortment">Other / Assortment</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#51324F] mb-1.5">
                        Event Date
                      </label>
                      <input
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF8F0] border border-[#E8D8C5] text-sm text-[#59443B] focus:outline-none focus:ring-2 focus:ring-[#A66A91]/40 focus:border-[#A66A91]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#51324F] mb-1.5">
                        Number of Guests
                      </label>
                      <input
                        type="number"
                        name="guests"
                        min={1}
                        value={formData.guests}
                        onChange={handleChange}
                        placeholder="e.g. 25"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFF8F0] border border-[#E8D8C5] text-sm text-[#59443B] focus:outline-none focus:ring-2 focus:ring-[#A66A91]/40 focus:border-[#A66A91]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#51324F] mb-1.5">
                      Message / Special Requests
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your event, flavor ideas, or special requests..."
                      className="w-full px-4 py-3 rounded-xl bg-[#FFF8F0] border border-[#E8D8C5] text-sm text-[#59443B] focus:outline-none focus:ring-2 focus:ring-[#A66A91]/40 focus:border-[#A66A91] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#51324F] text-[#FFF8F0] text-sm font-semibold hover:bg-[#A66A91] transition-colors shadow-soft"
                  >
                    Send an Inquiry
                  </button>
                  <p className="text-xs text-center text-[#59443B]/65">
                    Opens your email app with all form details pre-filled to{" "}
                    {CONTACT_INFO.email} — no backend required.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;