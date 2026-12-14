"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Send,
  Calendar,
  Clock,
  Phone,
  Mail,
  User,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { contactSchema, ContactFormData } from "@/lib/validations/contact";
import { createContactSubmission } from "@/lib/actions/leads";
import { cn } from "@/lib/utils";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialIntent = (searchParams.get("intent") as "general" | "buy" | "sell" | "call") || "general";

  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      intent: initialIntent,
      subject: initialIntent === "call" ? "Schedule a Private Advisory Call" : "",
      preferredTime: "morning",
      preferredDate: new Date().toISOString().split("T")[0],
    },
  });

  const selectedIntent = watch("intent");

  useEffect(() => {
    if (initialIntent) {
      setValue("intent", initialIntent);
      if (initialIntent === "call") {
        setValue("subject", "Schedule a Private Advisory Call");
      }
    }
  }, [initialIntent, setValue]);

  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setServerError(null);
    try {
      const res = await createContactSubmission(data);
      if (res.success) {
        setIsSuccess(true);
        reset();
      } else {
        setServerError(res.message);
      }
    } catch {
      setServerError("An error occurred transmitting your message. Please reach us via our direct telephone line.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-[#082B21] border border-accent/40 rounded-3xl p-8 sm:p-12 text-center text-white shadow-elevated">
        <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-accent mx-auto mb-4">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold text-white tracking-tight">
          Advisory Request Received
        </h3>
        <p className="mt-3 text-sm text-white/70 max-w-md mx-auto leading-relaxed">
          Thank you for reaching out to RossyRealestate.com. A senior managing director will review your details and connect with you within two business hours.
        </p>
        <button
          type="button"
          onClick={() => setIsSuccess(false)}
          className="mt-8 px-8 py-3 rounded-pill bg-accent hover:bg-accent-hover text-primary font-bold text-xs uppercase tracking-wider transition shadow-sm"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E2E8E5] shadow-card">
      <div className="mb-8">
        <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Confidential Fiduciary Desk</span>
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
          {selectedIntent === "call" ? "Schedule a Private Advisory Call" : "Connect with Our Advisory Team"}
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-brand-text-muted">
          All communications are governed by strict nondisclosure and fiduciary duty standards.
        </p>
      </div>

      {serverError && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">
          {serverError}
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Intent Selector Buttons */}
        <div>
          <label className="block text-xs font-semibold text-brand-text mb-2">
            Nature of Consultation
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(
              [
                { id: "general", label: "General Inquiry" },
                { id: "buy", label: "Acquiring Property" },
                { id: "sell", label: "Selling an Estate" },
                { id: "call", label: "Schedule Call" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setValue("intent", item.id);
                  if (item.id === "call") {
                    setValue("subject", "Schedule a Private Advisory Call");
                  }
                }}
                className={cn(
                  "py-2.5 px-3 rounded-xl text-xs font-bold border transition text-center",
                  selectedIntent === item.id
                    ? "bg-primary text-accent border-primary shadow-sm"
                    : "bg-surface-muted text-brand-text border-[#E2E8E5] hover:bg-gray-100"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Date and Time (shown when Schedule Call or preferred) */}
        {selectedIntent === "call" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-surface-muted border border-[#E2E8E5]">
            <div>
              <label className="block text-xs font-semibold text-brand-text mb-1">
                Preferred Date
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-accent absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="date"
                  {...register("preferredDate")}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-white text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-text mb-1">
                Preferred Time Window
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-accent absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  {...register("preferredTime")}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-white text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
                >
                  <option value="morning">Morning (09:00 - 12:00 EST)</option>
                  <option value="afternoon">Afternoon (12:00 - 17:00 EST)</option>
                  <option value="evening">Evening (17:00 - 20:00 EST)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Name and Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-brand-text mb-1">
              Full Name *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                {...register("name")}
                placeholder="e.g. Eleanor Vance"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            {errors.name && (
              <p className="mt-1 text-[11px] text-red-500">{errors.name.message}</p>
            )}
          </div>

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
        </div>

        {/* Phone and Subject */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-brand-text mb-1">
              Telephone *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                {...register("phone")}
                placeholder="+1 (800) 000-0000"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            {errors.phone && (
              <p className="mt-1 text-[11px] text-red-500">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-brand-text mb-1">
              Subject *
            </label>
            <input
              type="text"
              {...register("subject")}
              placeholder="e.g. Waterfront Estate Inquiry"
              className="w-full px-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent"
            />
            {errors.subject && (
              <p className="mt-1 text-[11px] text-red-500">{errors.subject.message}</p>
            )}
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-xs font-semibold text-brand-text mb-1">
            Message or Specific Portfolio Criteria *
          </label>
          <div className="relative">
            <MessageSquare className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <textarea
              rows={4}
              {...register("message")}
              placeholder="Provide any relevant specifications, target locations, or timing preferences..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-muted text-xs sm:text-sm text-brand-text border border-[#E2E8E5] focus:outline-none focus:ring-2 focus:ring-accent resize-none"
            />
          </div>
          {errors.message && (
            <p className="mt-1 text-[11px] text-red-500">{errors.message.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 px-8 rounded-pill bg-accent hover:bg-accent-hover text-primary font-bold text-sm tracking-wider uppercase transition shadow-card flex items-center justify-center gap-2 disabled:opacity-50 active:scale-98"
        >
          <Send className="w-4 h-4" />
          <span>
            {isSubmitting
              ? "Transmitting Request..."
              : selectedIntent === "call"
              ? "Confirm & Schedule Private Call"
              : "Transmit Confidential Inquiry"}
          </span>
        </button>

        <p className="text-[11px] text-brand-text-muted text-center pt-2">
          Strict non-disclosure policy. Your contact details remain confidential and are never shared.
        </p>
      </form>
    </div>
  );
}
