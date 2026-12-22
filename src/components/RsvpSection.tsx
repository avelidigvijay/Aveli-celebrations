"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { GoldDivider } from "./OrnamentalMotifs";

export default function RsvpSection() {
  const [attendees, setAttendees] = useState("2");
  const [guestNames, setGuestNames] = useState<string[]>(["", ""]);
  const [attendance, setAttendance] = useState<"attending" | "declining">("attending");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "unconfigured">("idle");
  const [feedback, setFeedback] = useState("");

  const attendeeCount = Math.max(1, Math.min(10, Number(attendees) || 1));

  const handleAttendeesChange = (value: string) => {
    const count = Math.max(1, Math.min(10, Number(value) || 1));
    setAttendees(String(count));
    setGuestNames((prev) => {
      if (prev.length === count) return prev;
      if (prev.length > count) return prev.slice(0, count);
      return [...prev, ...Array(count - prev.length).fill("")];
    });
  };

  const handleGuestNameChange = (index: number, value: string) => {
    setGuestNames((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const activeNames =
      attendance === "attending"
        ? Array.from({ length: attendeeCount }, (_, idx) => (guestNames[idx] ?? "").trim())
        : [(guestNames[0] ?? "").trim()];

    const missingIndex = activeNames.findIndex((guestName) => guestName.length < 2);
    if (missingIndex !== -1) {
      setStatus("error");
      setFeedback(
        attendance === "attending" && attendeeCount > 1
          ? `Please enter the full name for Guest ${missingIndex + 1} before submitting.`
          : "Please enter your name before submitting."
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: activeNames[0],
          guestNames: activeNames,
          attendees: attendance === "attending" ? attendeeCount : 0,
          attendance,
          message: message.trim(),
        }),
      });

      const data = await response.json();

      if (response.status === 503 || data.configured === false) {
        setStatus("unconfigured");
        setFeedback(
          data.error ||
            "RSVP backend is not yet connected. Configure RSVP_WEBHOOK_URL or Supabase credentials in environment variables to enable live guest confirmations."
        );
        return;
      }

      if (!response.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit RSVP right now. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Thank you! Your presence is eagerly awaited.");
      setAttendees("2");
      setGuestNames(["", ""]);
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error occurred. Please check your connection and try again.");
    }
  };

  return (
    <section id="rsvp" className="relative py-20 sm:py-28 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-maroon">
            Kindly Respond
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-bold tracking-[0.18em] text-maroon">
            RSVP
          </h2>
          <p className="mt-2 text-sm text-ink-muted max-w-md mx-auto">
            Please share your confirmation so we can warmly prepare to welcome you and your family.
          </p>
          <GoldDivider className="my-6" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="parchment-panel temple-border rounded-[2rem] p-6 sm:p-10"
        >
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-10 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 220, damping: 16 }}
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-leaf/15 text-leaf border border-leaf/30"
                >
                  <CheckCircle2 className="h-9 w-9" />
                </motion.div>
                <h3 className="mt-5 font-serif text-3xl font-bold text-maroon">
                  Thank You!
                </h3>
                <p className="mt-2 text-sm sm:text-base text-ink-muted max-w-sm mx-auto">
                  {feedback}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 rounded-full border border-gold px-6 py-2 text-xs font-semibold tracking-wider uppercase text-maroon hover:bg-sandalwood/50 transition"
                >
                  Send Another Response
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                {/* Attendance toggle */}
                <div>
                  <span className="block text-xs font-semibold tracking-[0.18em] uppercase text-ink mb-2">
                    Attendance Confirmation
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttendance("attending")}
                      className={`rounded-xl border px-4 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-gold ${
                        attendance === "attending"
                          ? "border-maroon bg-maroon text-ivory shadow-sm"
                          : "border-gold/40 bg-ivory text-ink-muted hover:border-gold"
                      }`}
                    >
                      Joyfully Attending
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttendance("declining")}
                      className={`rounded-xl border px-4 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-gold ${
                        attendance === "declining"
                          ? "border-terracotta bg-terracotta text-ivory shadow-sm"
                          : "border-gold/40 bg-ivory text-ink-muted hover:border-gold"
                      }`}
                    >
                      Sending Blessings
                    </button>
                  </div>
                </div>

                {attendance === "attending" ? (
                  <>
                    <div>
                      <label
                        htmlFor="rsvp-attendees"
                        className="block text-xs font-semibold tracking-[0.18em] uppercase text-ink mb-2"
                      >
                        Number of Attendees
                      </label>
                      <select
                        id="rsvp-attendees"
                        value={attendees}
                        onChange={(e) => handleAttendeesChange(e.target.value)}
                        className="w-full rounded-xl border border-gold/45 bg-ivory/90 px-4 py-3 text-sm text-ink focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? "Guest" : "Guests"}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="rsvp-guest-name-0"
                        className="block text-xs font-semibold tracking-[0.18em] uppercase text-ink mb-2"
                      >
                        {attendeeCount === 1 ? "Guest Name *" : "Guest Names *"}
                      </label>
                      <div className="space-y-3">
                        {Array.from({ length: attendeeCount }, (_, idx) => (
                          <input
                            key={idx}
                            id={`rsvp-guest-name-${idx}`}
                            type="text"
                            required
                            value={guestNames[idx] ?? ""}
                            onChange={(e) => handleGuestNameChange(idx, e.target.value)}
                            placeholder={
                              attendeeCount === 1
                                ? "Enter your full name"
                                : `Guest ${idx + 1} full name`
                            }
                            aria-label={`Guest ${idx + 1} name`}
                            className="w-full rounded-xl border border-gold/45 bg-ivory/90 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
                          />
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div>
                    <label
                      htmlFor="rsvp-name"
                      className="block text-xs font-semibold tracking-[0.18em] uppercase text-ink mb-2"
                    >
                      Guest Name *
                    </label>
                    <input
                      id="rsvp-name"
                      type="text"
                      required
                      value={guestNames[0] ?? ""}
                      onChange={(e) => handleGuestNameChange(0, e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-gold/45 bg-ivory/90 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="rsvp-message"
                    className="block text-xs font-semibold tracking-[0.18em] uppercase text-ink mb-2"
                  >
                    Blessings / Message (Optional)
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your warm wishes..."
                    className="w-full rounded-xl border border-gold/45 bg-ivory/90 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-gold/40 resize-none"
                  />
                </div>

                {(status === "error" || status === "unconfigured") && (
                  <div
                    role="alert"
                    className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs sm:text-sm ${
                      status === "unconfigured"
                        ? "border-gold bg-sandalwood/50 text-ink"
                        : "border-red-300 bg-red-50 text-red-900"
                    }`}
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-terracotta" />
                    <p>{feedback}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-maroon px-8 py-3.5 text-sm font-semibold tracking-[0.18em] uppercase text-ivory shadow-temple transition hover:bg-maroon-light disabled:opacity-65 focus:outline-none focus:ring-2 focus:ring-gold"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Confirm RSVP</span>
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
