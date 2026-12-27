/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useMemo, useState, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2, Calendar, Clock, MapPin } from "lucide-react";
import { BOOKING_OPTIONS } from "@/src/data/spaData";
import { useBranch } from "@/src/context/BranchContext";
import { useLanguage } from "@/src/context/LanguageContext";
import { Button } from "@/src/components/ui/Button";
import { createBookingRequest } from "@/src/lib/api";

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialRitualId?: string | null;
}

export function BookingDrawer({
  isOpen,
  onClose,
  initialRitualId,
}: BookingDrawerProps) {
  const { branch, branchId } = useBranch();
  const { locale, t } = useLanguage();

  const availableOptions = useMemo(
    () =>
      BOOKING_OPTIONS.filter((opt) => opt.availableBranches.includes(branchId)),
    [branchId],
  );

  const resolveOptionId = (targetId?: string | null) => {
    if (!targetId) return availableOptions[0]?.id || "";
    const exactMatch = availableOptions.find((opt) => opt.id === targetId);
    if (exactMatch) return exactMatch.id;
    const pillarMatch = availableOptions.find(
      (opt) => opt.pillarId === targetId,
    );
    return pillarMatch?.id || availableOptions[0]?.id || "";
  };

  const [selectedRitualId, setSelectedRitualId] = useState<string>(() =>
    resolveOptionId(initialRitualId),
  );
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("14:00");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    setSelectedRitualId(resolveOptionId(initialRitualId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialRitualId, branchId, availableOptions]);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setSubmitError(null);
    }
  }, [isOpen]);

  const selectedOption =
    availableOptions.find((opt) => opt.id === selectedRitualId) ||
    availableOptions[0];

  const timeSlots = ["10:00", "11:30", "14:00", "16:00", "17:30", "19:00"];

  const buildWhatsAppUrl = () => {
    const cleanPhone = branch.phone.replace(/[^\d]/g, "");
    const ritualLabel = selectedOption
      ? locale === "fr"
        ? selectedOption.labelFr
        : selectedOption.labelEn
      : "";
    const message =
      locale === "fr"
        ? `Bonjour Spa Miu (${branch.name}), je souhaite réserver : ${ritualLabel} le ${date || "prochainement"} à ${timeSlot}. Nom : ${fullName}, Tél : ${phone}${notes ? `, Notes : ${notes}` : ""}.`
        : `Hello Spa Miu (${branch.name}), I would like to book: ${ritualLabel} on ${date || "soon"} at ${timeSlot}. Name: ${fullName}, Phone: ${phone}${notes ? `, Notes: ${notes}` : ""}.`;

    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedOption) return;

    setSubmitError(null);
    setIsSubmitting(true);

    try {
      await createBookingRequest({
        branchId,
        pillarId: selectedOption.pillarId as
          | "hammam"
          | "massage"
          | "headspa"
          | "piscine"
          | "yoga",
        optionId: selectedOption.id,
        optionLabel:
          locale === "fr" ? selectedOption.labelFr : selectedOption.labelEn,
        priceDzd: selectedOption.priceDzd,
        date,
        timeSlot,
        fullName,
        phone,
        notes,
        locale,
      });

      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : locale === "fr"
            ? "Impossible d'enregistrer la demande."
            : "Could not save your booking request.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2A1D18]/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-xl flex-col overflow-y-auto rounded-[30px] border border-white/85 bg-linear-to-r from-[#E8C99B] via-[#F7E3D4] to-[#EBB6B2] p-6 text-[#3A2E2B] shadow-[0_24px_60px_rgba(58,46,43,0.25),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl sm:p-7"
          >
            <div className="flex items-start justify-between border-b border-[#3A2E2B]/15 pb-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#6E5C56]">
                  {branch.name}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-medium sm:text-3xl">
                  {t.nav.bookNow}
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close booking modal"
                className="cursor-pointer rounded-full bg-white/45 p-2 text-[#3A2E2B] transition hover:bg-white/75"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="h-12 w-12 stroke-[1.5] text-[#3A2E2B]" />
                <h3 className="mt-4 font-serif text-2xl">
                  {locale === "fr" ? "Demande Envoyée" : "Request Received"}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#3A2E2B]/80">
                  {locale === "fr"
                    ? `Merci ${fullName || ""}. Notre équipe à ${branch.name} confirmera votre créneau (${date || "prochainement"} à ${timeSlot}) par téléphone.`
                    : `Thank you ${fullName || ""}. Our ${branch.name} team will confirm your slot (${date || "soon"} at ${timeSlot}) by phone.`}
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-[#3A2E2B]/25 bg-white/75 px-6 py-2.5 text-sm font-medium text-[#3A2E2B] transition hover:bg-white"
                  >
                    {locale === "fr"
                      ? "Envoyer sur WhatsApp"
                      : "Send on WhatsApp"}
                  </a>
                  <Button onClick={onClose} className="px-8">
                    {locale === "fr" ? "Fermer" : "Done"}
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-5 flex flex-col gap-4"
              >
                <div className="rounded-2xl border border-white/75 bg-white/55 px-4 py-2.5 text-xs text-[#3A2E2B]/85">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#6E5C56]" />
                    <span>{branch.address}</span>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#3A2E2B]/80">
                    {locale === "fr" ? "Choisir un rituel" : "Select Ritual"}
                  </label>
                  <select
                    value={selectedRitualId}
                    onChange={(e) => setSelectedRitualId(e.target.value)}
                    className="w-full rounded-2xl border border-white/80 bg-white/70 px-4 py-2.5 text-sm text-[#3A2E2B] outline-none focus:border-[#3A2E2B]/40"
                  >
                    {availableOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {locale === "fr" ? opt.labelFr : opt.labelEn}
                        {opt.durationLabel
                          ? ` (${opt.durationLabel})`
                          : ""} — {opt.priceDzd.toLocaleString()} DA
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#3A2E2B]/80">
                      <Calendar className="h-3.5 w-3.5 text-[#6E5C56]" />
                      {locale === "fr" ? "Date" : "Date"}
                    </label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-2xl border border-white/80 bg-white/70 px-3.5 py-2 text-sm text-[#3A2E2B] outline-none focus:border-[#3A2E2B]/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#3A2E2B]/80">
                      <Clock className="h-3.5 w-3.5 text-[#6E5C56]" />
                      {locale === "fr" ? "Heure" : "Time"}
                    </label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full rounded-2xl border border-white/80 bg-white/70 px-3.5 py-2 text-sm text-[#3A2E2B] outline-none focus:border-[#3A2E2B]/40"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#3A2E2B]/80">
                      {locale === "fr" ? "Nom complet" : "Full Name"}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={
                        locale === "fr" ? "Votre nom" : "Your full name"
                      }
                      className="w-full rounded-2xl border border-white/80 bg-white/70 px-4 py-2.5 text-sm text-[#3A2E2B] outline-none placeholder:text-[#6E5C56]/70 focus:border-[#3A2E2B]/40"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#3A2E2B]/80">
                      {locale === "fr" ? "Téléphone" : "Phone Number"}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+213 ..."
                      className="w-full rounded-2xl border border-white/80 bg-white/70 px-4 py-2.5 text-sm text-[#3A2E2B] outline-none placeholder:text-[#6E5C56]/70 focus:border-[#3A2E2B]/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#3A2E2B]/80">
                    {locale === "fr" ? "Notes (optionnel)" : "Notes (optional)"}
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      locale === "fr"
                        ? "Préférences de pression, allergies..."
                        : "Pressure preferences, allergies..."
                    }
                    className="w-full rounded-2xl border border-white/80 bg-white/70 px-4 py-2 text-sm text-[#3A2E2B] outline-none placeholder:text-[#6E5C56]/70 focus:border-[#3A2E2B]/40"
                  />
                </div>

                {submitError && (
                  <p className="rounded-xl bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-900">
                    {submitError}
                  </p>
                )}

                {selectedOption && (
                  <div className="mt-1 flex flex-col gap-3 border-t border-[#3A2E2B]/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-sm">
                      {selectedOption.durationLabel && (
                        <span className="text-[#3A2E2B]/75">
                          {selectedOption.durationLabel} •{" "}
                        </span>
                      )}
                      <span className="font-semibold text-[#3A2E2B]">
                        {selectedOption.priceDzd.toLocaleString()} DZD
                      </span>
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-7 py-3"
                    >
                      {isSubmitting
                        ? locale === "fr"
                          ? "Envoi..."
                          : "Saving..."
                        : locale === "fr"
                          ? "Confirmer la Demande"
                          : "Confirm Request"}
                    </Button>
                  </div>
                )}
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
