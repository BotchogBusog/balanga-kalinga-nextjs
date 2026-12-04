export const metadata = {
  title: "Privacy Policy | Balanga Kalinga",
  description: "How Balanga Kalinga collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <>
      <div className="page-heading">
        <div className="eyebrow">Balanga Kalinga</div>
        <h1 style={{ marginTop: 4 }}>Privacy Policy</h1>
        <p className="muted" style={{ marginTop: 6 }}>Last updated: December 4, 2026</p>
      </div>

      <div className="card">
        <p>This page explains what information Balanga Kalinga uses and how it is handled when you use the student wellness portal. The portal supports student wellness and counseling; it is not a medical service.</p>
      </div>

      <section className="card">
        <h2>Information the portal stores</h2>
        <ul style={{ marginLeft: 20, lineHeight: 1.8 }}>
          <li><strong>Account details:</strong> your name, email address, optional student ID, course, year level, and school. Your password is stored as a hash, not as plain text.</li>
          <li><strong>Wellness check-ins:</strong> your answers and the resulting category, summary, suggestions, and date are saved with your account. The student pages show supportive feedback rather than the category or score.</li>
          <li><strong>AI conversations:</strong> your chat messages and AI replies are saved in conversation history under your account.</li>
          <li><strong>Counseling requests:</strong> requested appointment date and time, counselor, meeting method, optional notes, and request status.</li>
          <li><strong>Sign-in cookie:</strong> a necessary, HTTP-only session cookie keeps you signed in. It expires after seven days.</li>
        </ul>
      </section>

      <section className="card">
        <h2>How information is used and shared</h2>
        <ul style={{ marginLeft: 20, lineHeight: 1.8 }}>
          <li>Account information is used to provide sign-in and student services.</li>
          <li>In the admin reports, wellness categories are shown as totals. The admin dashboard does not show individual wellness answers or connect those totals to a student.</li>
          <li>Counselors can see the appointment requests assigned to them, including the details and notes needed to respond.</li>
          <li>If live AI is enabled, your chat text and recent conversation context may be sent to the AI provider configured for the portal. Wellness answers may also be sent for analysis. That provider processes the information under its own privacy terms. Avoid including names or other identifying details in messages.</li>
          <li>If welcome email is enabled, your name and email address are sent through the configured email service to deliver the message.</li>
          <li>The site loads the Plus Jakarta Sans font from Google Fonts. Google receives the normal technical information involved in loading that font.</li>
        </ul>
      </section>

      <section className="card">
        <h2>Your choices and data retention</h2>
        <p>You can clear your wellness-check history from the Wellness Check page and delete individual AI conversations from Kalinga AI. The portal does not currently publish a fixed retention period. Account and appointment records may remain until they are removed by an administrator.</p>
        <p style={{ marginTop: 10 }}>For questions or requests about your account information, contact BPSU Student Development and Wellness Services or the university’s Data Protection Officer through official university channels.</p>
      </section>

      <section className="card">
        <h2>Security and changes</h2>
        <p>Passwords are hashed, access to portal features depends on account role, and the sign-in cookie is not readable by browser JavaScript. No online service can guarantee complete security. This policy may be updated when the portal’s practices change.</p>
      </section>

      <p className="muted" style={{ margin: "0 0 18px" }}>If you are in immediate danger, contact emergency services at 911 or the NCMH Crisis Hotline at 1553.</p>
    </>
  );
}
