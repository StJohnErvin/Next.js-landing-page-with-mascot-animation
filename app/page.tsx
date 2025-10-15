"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Mascot from "./components/Mascot";
export default function Page() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<
    "idle" | "hover" | "typing" | "success" | "error"
  >("idle");
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  async function onSubmit(e: any) {
    e.preventDefault();
    setErr(null);
    if (!isValid) {
      setState("error");
      setErr("Please enter a valid email.");
      return;
    }
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setOk(true);
        setState("success");
      } else {
        setErr("Something went wrong.");
        setState("error");
      }
    } catch {
      setErr("Network error.");
      setState("error");
    }
  }
  return (
    <main className="container">
      <div className="hero">
        <section>
          <div className="badge">Early access</div>
          <h1 className="h1">Learn smarter with a friendly coach</h1>
          <p className="p">
            Join the waitlist. We’ll email you when it’s ready.
          </p>
          <div className="card">
            {!ok ? (
              <form onSubmit={onSubmit} className="form">
                <input
                  className="input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setState(e.target.value ? "typing" : "idle");
                  }}
                />
                <motion.button
                  className="button"
                  type="submit"
                  onHoverStart={() => setState("hover")}
                  onHoverEnd={() => setState("idle")}
                  whileHover={{ y: -1, scale: 1.02 }}
                  whileTap={{ y: 0, scale: 0.99 }}
                >
                  Notify me
                </motion.button>
              </form>
            ) : (
              <div>
                <div
                  className="p"
                  style={{ color: "#2d6624", fontWeight: 700 }}
                >
                  You’re on the list! 🎉
                </div>
                <div className="footer-note">We’ll be in touch soon.</div>
              </div>
            )}
            {err && <div style={{ color: "#d94b4b", marginTop: 8 }}>{err}</div>}
            <div className="footer-note">No spam. Unsubscribe anytime.</div>
          </div>
        </section>
        <section>
          <Mascot state={state} />
        </section>
      </div>
    </main>
  );
}
