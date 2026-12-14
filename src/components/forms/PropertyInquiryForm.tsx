"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send, Clock, Phone, Mail, User } from "lucide-react";
import { inquirySchema, InquiryFormData } from "@/lib/validations/inquiry";
import { createPropertyInquiry } from "@/lib/actions/leads";

interface PropertyInquiryFormProps {
  propertyId: string;
  propertyTitle: string;
}

export function PropertyInquiryForm({
  propertyId,
  propertyTitle,
}: PropertyInquiryFormProps) {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      propertyId,
      propertyTitle,
      preferredTime: "morning",
      message: `Hello, I would like to schedule a private viewing and receive full prospectus information for ${propertyTitle}.`,
    },
  });

  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit = async (data: InquiryFormData) => {
    setIsSubmitting(true);
    setServerError(null);
    try {
      const res = await createPropertyInquiry(data, propertyId, propertyTitle);
      if (res.success) {
        setIsSuccess(true);
        reset();
      } else {
        setServerError(res.message);
      }
    } catch {
      setServerError("An unexpected error occurred. Please try again or call our advisory desk.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-[#082B21] border border-accent/40 rounded-2xl p-8 text-center text-white shadow-elevated">
        <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center text-accent mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h4 className="text-xl font-bold text-white tracking-tight">
          Inquiry Successfully Dispatched
        </h4>
        <p className="mt-2 text-sm text-white/70 leading-relaxed">
          Thank you for your interest in <span className="text-accent font-semibold">{propertyTitle}</span>. Our senior estate specialist will contact you shortly to arrange a confidential private showing.
        </p>
        <button
          type="button"
          onClick={() => setIsSuccess(false)}
          className="mt-6 px-6 py-2.5 rounded-pill bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-wider uppercase border border-white/20 transition"
        >
          Send Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8E5] p-6 sm:p-8 shadow-card">
      <div className="mb-6">
        <span className="text-[11px] font-bold text-accent uppercase tracking-widest block mb-1">
          Private Client Desk
        </span>
        <h3 className="text-xl font-bold text-primary tracking-tight">
          Inquire About This Property
        </h3>
        <p className="mt-1 text-xs text-brand-text-muted">
          Confidential advisory &amp; private showings tailored to your schedule.
        </p>
      </div>

      {serverError && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">
          {serverError}
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-semibold text-brand-text mb-1">
            Full Name *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              {...register("name")}
              placeholder="e.g. Lord Harrington"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          {errors.name && (
            <p className="mt-1 text-[11px] text-red-500">{errors.name.message}</p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label className="block text-xs font-semibold text-brand-text mb-1">
            Email Address *
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              {...register("email")}
              placeholder="e.g. name@familyoffice.com"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-[11px] text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Telephone */}
        <div>
          <label className="block text-xs font-semibold text-brand-text mb-1">
            Phone Number *
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="tel"
              {...register("phone")}
              placeholder="+1 (555) 000-0000"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          {errors.phone && (
            <p className="mt-1 text-[11px] text-red-500">{errors.phone.message}</p>
          )}
        </div>

        {/* Preferred Consultation Time */}
        <div>
          <label className="block text-xs font-semibold text-brand-text mb-1">
            Preferred Contact Window
          </label>
          <div className="relative">
            <Clock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              {...register("preferredTime")}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
            >
              <option value="morning">Morning (09:00 - 12:00)</option>
              <option value="afternoon">Afternoon (12:00 - 17:00)</option>
              <option value="evening">Evening (17:00 - 20:00)</option>
            </select>
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-xs font-semibold text-brand-text mb-1">
            Message or Specific Inquiries *
          </label>
          <textarea
            rows={3}
            {...register("message")}
            className="w-full px-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent resize-none"
          />
          {errors.message && (
            <p className="mt-1 text-[11px] text-red-500">{errors.message.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 px-6 rounded-pill bg-accent hover:bg-accent-hover text-primary font-bold text-sm transition shadow-card flex items-center justify-center gap-2 disabled:opacity-50 active:scale-98"
        >
          <Send className="w-4 h-4" />
          <span>{isSubmitting ? "Dispatching Inquiry..." : "Request Private Showing"}</span>
        </button>

        <p className="text-[10px] text-brand-text-muted text-center pt-2">
          Strict non-disclosure agreements honored. Your details remain fully confidential.
        </p>
      </form>
    </div>
  );
}
