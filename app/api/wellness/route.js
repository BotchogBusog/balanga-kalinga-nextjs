// JSON endpoint used by the wellness-check modal (POST /api/wellness).
import { NextResponse } from "next/server";           // helper for building JSON responses
import jwt from "jsonwebtoken";                       // verify the session token
import { cookies } from "next/headers";               // read cookies on the server
import { query } from "../../../lib/db";              // database helper
import { analyzeWellness } from "../../../lib/ai";    // AI/baseline analysis of the answers
import { QUESTIONS } from "../../../lib/wellness";    // the shared question list

// Secret used to verify the signed session cookie.
const SECRET = process.env.JWT_SECRET || "balanga-kalinga-dev-secret-change-me";

// sessionUser — read the session cookie and return the matching user row, or null.
async function sessionUser() {
  const token = cookies().get("bk_session")?.value;   // the signed session token
  if (!token) return null;                            // no cookie -> not logged in
  try {
    const payload = jwt.verify(token, SECRET);                      // validate the token
    const rows = await query("SELECT * FROM users WHERE id = ? LIMIT 1", [payload.uid]); // load the user
    return rows[0] || null;                                         // the row, or null if deleted
  } catch {
    return null;                                                    // invalid/expired token -> not logged in
  }
}

// POST /api/wellness — score a submitted wellness check and store it.
export async function POST(req) {
  const user = await sessionUser();                                              // who is calling?
  if (!user) return NextResponse.json({ error: "Not logged in" }, { status: 401 }); // must be signed in
  if (user.role !== "student") {
    // Only students take the check; staff have their own pages.
    return NextResponse.json({ error: "Only student accounts can take the wellness check." }, { status: 403 });
  }

  const body = await req.json().catch(() => ({}));            // parse the JSON body (tolerate bad input)
  const raw = Array.isArray(body.answers) ? body.answers : []; // the submitted answer values

  // Require exactly one answer per question.
  if (raw.length !== QUESTIONS.length) {
    return NextResponse.json({ error: "Please answer all 10 questions." }, { status: 400 });
  }

  // Normalise every answer to an integer in the 1..5 range.
  const answers = [];
  for (let i = 0; i < QUESTIONS.length; i++) {
    const n = parseInt(raw[i], 10);                           // this answer as a number
    // A missing/invalid answer -> reject the whole submission.
    if (!Number.isFinite(n)) return NextResponse.json({ error: "Please answer all 10 questions." }, { status: 400 });
    answers.push(Math.min(5, Math.max(1, n)));                // clamp to 1..5
  }

  // Pair each numeric answer with its question area.
  const values = answers.map((value, i) => ({ question: QUESTIONS[i].area, value }));
  const analysis = await analyzeWellness(values);             // AI/baseline analysis

  // Save the assessment (answers and suggestions stored as JSON text).
  await query(
    "INSERT INTO wellness_assessments (user_id,answers,overall_level,summary,suggested_actions) VALUES (?,?,?,?,?)",
    [user.id, JSON.stringify(values), analysis.riskLevel, analysis.summary, JSON.stringify(analysis.suggestions)]
  );

  // Keep risk levels and scores in the database for admin reporting only.
  // Students get calm, supportive feedback without a risk label or score.
  const studentSummary = {
    low: "Thank you for checking in. Keep noticing the routines and people that help you feel supported.",
    moderate: "Thank you for checking in. Some parts of life may feel demanding right now. Small steps and support from someone you trust can help.",
    high: "Thank you for checking in. You deserve support, and reaching out to a counselor or someone you trust is a good next step.",
  }[analysis.riskLevel] || "Thank you for checking in. Take things one step at a time, and reach out to someone you trust whenever you need support.";

  // Return only the student-facing feedback. Do not expose the admin risk category or score.
  return NextResponse.json({
    summary: studentSummary,
    weak: analysis.weakAreas,         // areas that may need support
    suggested: analysis.suggestions,  // suggested next steps
  });
}
