/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { LANDING_COPY } from "@/src/data/wajobabLandingData";
import { Button } from "@/src/elements/ui/button";
import { Input } from "@/src/elements/ui/input";
import { Textarea } from "@/src/elements/ui/textarea";
import { useContactInquiriesMutation } from "@/src/redux/api/contactApi";
import { ArrowRight, Building2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { ConnectProps } from "../../types/landingPage";
import { useLandingLocale } from "./LandingLocaleContext";

const Connect: React.FC<ConnectProps> = ({ data }) => {
  const prefersReducedMotion = useReducedMotion();
  const { locale, pick } = useLandingLocale();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [inquiries] = useContactInquiriesMutation();

  useEffect(() => {
    const onSelectPkg = (event: Event) => {
      const detail = (event as CustomEvent)?.detail;
      if (detail) {
        setFormData((prev) => ({
          ...prev,
          subject: detail.subject || prev.subject,
          message: detail.message || prev.message,
        }));
      }
    };
    window.addEventListener("wajobab:select-package", onSelectPkg);
    return () => window.removeEventListener("wajobab:select-package", onSelectPkg);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error(
        locale === "bn" ? "অনুগ্রহ করে সবগুলো ঘর পূরণ করুন।" : "Please fill in all fields."
      );
      return;
    }

    setLoading(true);
    try {
      const response = await inquiries(formData).unwrap();
      toast.success(
        response.message ||
          (locale === "bn"
            ? "আপনার বার্তা সফলভাবে পাঠানো হয়েছে!"
            : "Your inquiry has been submitted successfully!")
      );
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error: any) {
      toast.error(error?.message || "Failed to submit inquiry. Please try again.");
    }
    setLoading(false);
  };

  const contactPhone = data?.phone_no || LANDING_COPY.brand.phone;
  const contactEmail = data?.email || LANDING_COPY.brand.email;

  return (
    <section id="contact" className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
        >
          <span className="inline-block text-xs font-bold text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
            {pick(LANDING_COPY.contact.badge)}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-(--landing-text-dark) mb-4 leading-tight">
            {pick(LANDING_COPY.contact.title)}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {pick(LANDING_COPY.contact.description)}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Left: Info Cards */}
          <div className="lg:col-span-2 flex flex-col justify-center space-y-4">
            <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary shrink-0">
                <Building2 size={20} strokeWidth={2.2} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {LANDING_COPY.brand.name}
                </p>
                <p className="text-sm font-bold text-(--landing-text-dark) mt-0.5">
                  {pick(LANDING_COPY.brand.concernOf)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary shrink-0">
                <Phone size={20} strokeWidth={2.2} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {locale === "bn" ? "ফোন ও হোয়াটসঅ্যাপ" : "Phone & WhatsApp"}
                </p>
                <p className="text-sm font-bold text-(--landing-text-dark) mt-0.5">{contactPhone}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary shrink-0">
                <Mail size={20} strokeWidth={2.2} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {locale === "bn" ? "ইমেইল" : "Email"}
                </p>
                <p className="text-sm font-bold text-(--landing-text-dark) mt-0.5">{contactEmail}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary shrink-0">
                <MapPin size={20} strokeWidth={2.2} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {locale === "bn" ? "অফিস ও সার্ভিস" : "Location"}
                </p>
                <p className="text-sm font-bold text-(--landing-text-dark) mt-0.5">
                  {pick(LANDING_COPY.brand.location)}
                </p>
              </div>
            </div>

            <motion.a
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              href={`https://wa.me/${LANDING_COPY.brand.rawPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 h-12 rounded-2xl bg-primary hover:bg-(--primary-hover) text-white font-bold text-sm shadow-md shadow-emerald-600/20 transition-colors"
            >
              <MessageCircle size={18} />
              <span>
                {locale === "bn"
                  ? "সরাসরি WhatsApp-এ ডেমো ও প্রাইসিং জানুন"
                  : "Message Us Directly on WhatsApp"}
              </span>
            </motion.a>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-3">
            {data?.form_enabled !== false ? (
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200">
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      type="text"
                      placeholder={locale === "bn" ? "আপনার পূর্ণ নাম" : "Full Name"}
                      className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm text-(--landing-text-dark)"
                    />
                    <Input
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      type="email"
                      placeholder={locale === "bn" ? "ইমেইল অ্যাড্রেস" : "Email Address"}
                      className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm text-(--landing-text-dark)"
                    />
                  </div>
                  <Input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    type="text"
                    placeholder={
                      locale === "bn"
                        ? "বিষয় (যেমন: CRM + AI Calling প্যাকেজ)"
                        : "Subject (e.g., CRM + AI Voice Calling Quote)"
                    }
                    className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm text-(--landing-text-dark)"
                  />
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={
                      locale === "bn"
                        ? "আপনার কয়টি ওয়ার্কস্পেস, হোয়াটসঅ্যাপ নম্বর, ইমেইল বা ভয়েস এক্সটেনশন লাগবে লিখুন..."
                        : "Tell us your workspaces, WhatsApp numbers, email accounts, or voice extensions needed..."
                    }
                    rows={5}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-(--landing-text-dark)"
                  />
                  <Button
                    disabled={loading}
                    type="submit"
                    className="w-full h-12 rounded-xl bg-primary px-6 text-sm font-bold text-white transition-all hover:bg-primary/90 active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>
                      {loading
                        ? locale === "bn"
                          ? "পাঠানো হচ্ছে..."
                          : "Submitting..."
                        : locale === "bn"
                        ? "অনুরোধ পাঠান"
                        : "Send Inquiry"}
                    </span>
                    {!loading && <ArrowRight className="w-4 h-4" />}
                  </Button>
                </form>
              </div>
            ) : (
              <div className="w-full flex items-center justify-center p-12 bg-white rounded-2xl border-2 border-dashed border-slate-200">
                <p className="text-slate-400 font-medium">
                  Online contact form is currently disabled.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Connect;
