
'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Mascot from './components/Mascot';
import { useSound } from './components/providers';

export default function Page(){
  const [email, setEmail] = useState('');
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [hovering, setHovering] = useState(false);
  const { playBoop, canPlay } = useSound();

  const isTyping = email.length > 0;
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  async function onSubmit(e: any){
    e.preventDefault();
    setErr(null);
    if(!isValid){ setErr('Please enter a valid email.'); return; }
    setLoading(true);
    try{
      const res = await fetch('/api/subscribe', {
        method:'POST',
        headers:{ 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      if(res.ok){ setOk(true); if(canPlay()) playBoop(); }
      else setErr('Something went wrong. Try again.');
    }catch{
      setErr('Network error. Try again.');
    }finally{
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <div className="hero">
        <section>
          <div className="badge">Early access</div>
          <h1 className="h1">Learn smarter with a friendly coach</h1>
          <p className="p">Join the waitlist. We’ll email you when it’s ready.</p>

          <div className="card">
            {!ok ? (
              <form onSubmit={onSubmit} className="form">
                <input className="input" placeholder="you@example.com" value={email} onChange={(e)=>setEmail(e.target.value)} />
                <motion.button
                  className="button" type="submit" disabled={loading}
                  onHoverStart={()=>{ setHovering(true); if(canPlay()) playBoop(); }}
                  onHoverEnd={()=> setHovering(false)}
                  whileHover={{ y: -1, scale: 1.02 }}
                  whileTap={{ y: 0, scale: 0.99 }}
                >
                  {loading ? 'Saving...' : 'Notify me'}
                </motion.button>
              </form>
            ) : (
              <div>
                <div className="success">You’re on the list! 🎉</div>
                <div className="footer-note">We’ll be in touch soon.</div>
              </div>
            )}
            {err && <div style={{ color:'#d94b4b', marginTop: 8 }}>{err}</div>}
            <div className="footer-note">No spam. Unsubscribe anytime.</div>
          </div>
        </section>

        <section>
          <Mascot ok={ok} isTyping={isTyping} isValid={isValid} isHovering={hovering} />
        </section>
      </div>
    </main>
  );
}
