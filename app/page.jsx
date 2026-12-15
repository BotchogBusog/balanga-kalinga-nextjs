// Public landing page ("/"). Shows different buttons depending on whether
// someone is logged in, and advertises the three main services.
import Link from "next/link";                  // client-side navigation link
import { currentUser } from "../lib/auth";     // reads the current session user
import Wellness3D from "../components/Wellness3D";

// Server component: runs on the server for every request.
export default async function HomePage() {
  // Look up the logged-in user; null when nobody is signed in.
  const user = await currentUser().catch(() => null);
  // Two flags reused below to route staff to the correct dashboard.
  const isAdmin = user?.role === "admin";
  const isCounselor = user?.role === "counselor";
  return (
    <>
      {/* Hero: headline and the primary call-to-action buttons. */}
      <section className="home-hero">
        <div className="home-hero-copy">
          <div className="eyebrow">Balanga Kalinga · BPSU student support</div>
          <h1>Support for your well-being, every step of the way.</h1>
          <p>A private place to check in with yourself, find helpful guidance, and connect with a counselor when you need one.</p>
          <div className="hero-actions">
          {/* Logged in? Point them at their dashboard. */}
          {user ? (
            <>
              <Link href={isAdmin ? "/admin" : isCounselor ? "/counselor" : "/dashboard"} className="btn btn-primary">Go to dashboard</Link>
              {/* Only students get the AI-chat shortcut (staff do not use it). */}
              {!isAdmin && !isCounselor && <Link href="/ai-chat" className="btn btn-secondary">Talk to Kalinga AI</Link>}
            </>
          ) : (
            /* Logged out: invite them to register or sign in. */
            <>
              <Link href="/register" className="btn btn-primary">Create student account</Link>
              <Link href="/login" className="btn btn-secondary">Sign in</Link>
            </>
          )}
          </div>
        </div>
        <div className="home-hero-note"><Wellness3D /><span className="home-hero-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 4c-8 0-13 3.8-13 9.2 0 3.2 2.4 5.3 5.4 5.3C17.8 18.5 20 12 20 4Z" /><path d="M4 21c2.4-4.3 5.6-7.2 10.2-9.6" /></svg></span><strong>You don’t have to figure it out alone.</strong><span>Start with whichever kind of support feels right for you.</span></div>
      </section>
      {/* Three service cards: wellness check, Kalinga AI, and the counseling office. */}
      <div className="row g-3 home-services" style={{ marginTop: 24 }}>
        {/* Card 1 — wellness check (links to login first if not signed in). */}
        <div className="col-md-6 col-lg-4"><div className="card home-service-card h-100"><div className="eyebrow">01 · Assessment</div><h3 style={{ marginTop: 8 }}>Wellness Check</h3><p className="muted">Ten questions about stress, sleep, mood, and coping. Takes about two minutes.</p><div style={{ marginTop: 16 }}><Link href={user ? "/wellness" : "/login"} className="btn btn-secondary btn-small">Take wellness check <span aria-hidden="true">→</span></Link></div></div></div>
        {/* Card 2 — Kalinga AI companion. */}
        <div className="col-md-6 col-lg-4"><div className="card home-service-card h-100"><div className="eyebrow">02 · Guided support</div><h3 style={{ marginTop: 8 }}>Kalinga AI</h3><p className="muted">Get supportive information about common student concerns. AI responses are not professional counseling.</p><div style={{ marginTop: 16 }}><Link href={user ? "/ai-chat" : "/login"} className="btn btn-secondary btn-small">Open Kalinga AI <span aria-hidden="true">→</span></Link></div></div></div>
        {/* Card 3 — counseling appointment booking. */}
        <div className="col-md-6 col-lg-4"><div className="card home-service-card h-100"><div className="eyebrow">03 · Human support</div><h3 style={{ marginTop: 8 }}>Counseling office</h3><p className="muted">Review counselor availability and request an appointment for a date and time that works for you.</p><div style={{ marginTop: 16 }}><Link href={user ? "/counseling" : "/login"} className="btn btn-secondary btn-small">View counseling <span aria-hidden="true">→</span></Link></div></div></div>
      </div>
      {/* Two information cards: what the site offers, and its privacy/safety stance. */}
      <div className="row g-3" style={{ marginTop: 16 }}>
        {/* "How it helps" — a bullet list of benefits. */}
        <div className="col-md-6"><div className="card h-100"><h3>How it helps</h3><ul style={{ marginLeft: 18, color: "#475467", fontSize: 14, lineHeight: 1.8 }}><li>Wellness trends you can see over time</li><li>Private AI chat with safety guidance</li><li>Counseling appointments you can book and track</li></ul></div></div>
        {/* "Safe and private" — explains data privacy and the crisis safeguard. */}
        <div className="col-md-6"><div className="card home-safety-card h-100"><div className="eyebrow">Your well-being comes first</div><h3 style={{ marginTop: 6 }}>Safe and private</h3><p className="muted">Your wellness answers are saved with your account and stay in your history until you clear it. Admin reports show totals by category, not your individual answers. Counselors see appointment requests assigned to them, and your AI chats are private to your account.</p><p className="muted" style={{ marginTop: 10 }}><strong>Not a medical service.</strong> This platform supports wellness and does not diagnose or prescribe.</p><p className="home-crisis"><strong>Need urgent help?</strong> Call the NCMH Crisis Hotline at <a href="tel:1553">1553</a> or emergency services at <a href="tel:911">911</a>.</p></div></div>
      </div>
    </>
  );
}
