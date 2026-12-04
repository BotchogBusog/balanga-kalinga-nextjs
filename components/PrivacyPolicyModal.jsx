"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "balanga-kalinga-privacy-policy-seen";

export default function PrivacyPolicyModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      setOpen(window.localStorage.getItem(STORAGE_KEY) !== "true");
    } catch {
      setOpen(true);
    }
  }, []);

  function dismiss() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // The policy can still be dismissed if browser storage is unavailable.
    }
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className="privacy-modal-backdrop" role="presentation">
      <section className="card privacy-modal" role="dialog" aria-modal="true" aria-labelledby="privacy-modal-title">
        <div className="eyebrow">Please review</div>
        <h2 id="privacy-modal-title" style={{ marginTop: 5 }}>Your privacy at Balanga Kalinga</h2>
        <div className="privacy-modal-content">
          <p>This portal stores account details, wellness check-in answers and feedback, AI conversations, and counseling appointment details to provide its services.</p>
          <h3>Who can see your information?</h3>
          <p>Wellness reports show admins totals by category, not individual answers. Counselors see appointment requests assigned to them and the details needed to respond. Your AI chat history is saved under your account.</p>
          <h3>External services</h3>
          <p>When live AI is enabled, your chat text and recent conversation context—and wellness answers submitted for analysis—may be sent to the AI provider configured for the portal. Welcome email details may be handled by the configured email service. Avoid including identifying details in messages.</p>
          <h3>Your choices</h3>
          <p>You can clear wellness-check history from the Wellness Check page and delete individual AI conversations. The portal has no published fixed retention period; account and appointment records may remain until removed by an administrator.</p>
          <p>For privacy questions or requests, contact BPSU Student Development and Wellness Services or the university Data Protection Officer through official university channels. This portal is not a medical service.</p>
        </div>
        <div className="privacy-modal-actions">
          <a className="btn btn-secondary btn-small" href="/privacy">Read full policy</a>
          <button className="btn btn-primary btn-small" type="button" onClick={dismiss}>Continue to dashboard</button>
        </div>
      </section>
      <style jsx>{`
        .privacy-modal-backdrop { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; padding: 20px; background: rgba(16, 24, 40, .62); }
        .privacy-modal { width: min(100%, 640px); max-height: min(85vh, 760px); display: flex; flex-direction: column; }
        .privacy-modal-content { overflow-y: auto; margin-top: 14px; padding-right: 8px; color: #475467; line-height: 1.65; }
        .privacy-modal-content h3 { margin: 14px 0 4px; color: #182230; font-size: 15px; }
        .privacy-modal-actions { display: flex; justify-content: flex-end; gap: 10px; flex-wrap: wrap; margin-top: 18px; }
      `}</style>
    </div>
  );
}
