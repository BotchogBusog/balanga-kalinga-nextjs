// Shared sign-in page for students, counselors, and administrators.
import { redirect } from "next/navigation";
import { query } from "../../lib/db";
import { currentUser, setSessionCookie, verifyPassword } from "../../lib/auth";
import { isLoginValue } from "../../lib/validation";

export default async function LoginPage({ searchParams }) {
  const me = await currentUser().catch(() => null);
  if (me) redirect(me.role === "admin" ? "/admin" : me.role === "counselor" ? "/counselor" : "/dashboard");
  const error = searchParams?.error || null;

  async function loginAction(formData) {
    "use server";
    const login = (formData.get("login") || "").toString().trim();
    const password = (formData.get("password") || "").toString();
    if (!login || !password) redirect("/login?error=" + encodeURIComponent("Please fill in all fields."));
    if (!isLoginValue(login)) redirect("/login?error=" + encodeURIComponent("Use a valid email address or student ID (numbers and hyphens only)."));
    let rows;
    try {
      rows = await query("SELECT * FROM users WHERE email = ? OR student_id = ? LIMIT 1", [login, login]);
    } catch (error) {
      console.error("[Login] database lookup failed", { code: error?.code, message: error?.message });
      redirect("/login?error=" + encodeURIComponent("Unable to connect to the database. Check the Vercel/Aiven database settings."));
    }
    const u = rows[0];
    if (!u || !(await verifyPassword(password, u.password_hash))) {
      redirect("/login?error=" + encodeURIComponent("Invalid email or student ID, or password."));
    }
    await setSessionCookie(u.id);
    redirect(u.role === "admin" ? "/admin" : u.role === "counselor" ? "/counselor" : "/dashboard");
  }

  return (
    <div style={{ maxWidth: 480, margin: "30px auto" }}>
      <div className="card">
        <h1 style={{ fontSize: 22 }}>Sign in to Balanga Kalinga</h1>
        <p className="muted">Use your account email or student ID. We’ll take you to the right workspace.</p>
        {error && <div className="notice notice-error">{error}</div>}
        <form action={loginAction} style={{ marginTop: 16 }}>
          <div className="form-group"><label>Email or Student ID</label><input type="text" name="login" required maxLength={190} autoComplete="username" placeholder="Email address or student ID" /></div>
          <div className="form-group"><label>Password</label><input type="password" name="password" required placeholder="Your password" /></div>
          <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Login</button>
        </form>
        <p className="muted" style={{ marginTop: 14, textAlign: "center" }}>No account? <a href="/register">Create one</a></p>
        <p className="muted" style={{ marginTop: 8, textAlign: "center", fontSize: 13 }}>Students, counselors, and administrators all sign in here.</p>
        <div className="notice notice-info" style={{ marginTop: 14, fontSize: 13 }}>Demo student: alex@balanga.edu.ph / student123</div>
      </div>
    </div>
  );
}
