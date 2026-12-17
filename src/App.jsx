import { useMemo, useState } from "react";
import { LANGS, MOODS, PROVIDERS } from "./data.js";
import Card from "./components/Card.jsx";
import BookModal from "./components/BookModal.jsx";

export default function App() {
  const [mood, setMood] = useState(null);
  const [type, setType] = useState("all");
  const [lang, setLang] = useState("all");
  const [fee, setFee] = useState(1200);
  const [today, setToday] = useState(false);
  const [booking, setBooking] = useState(null);

  const list = useMemo(
    () =>
      PROVIDERS.filter(
        (p) =>
          (!mood || p.focus.includes(mood)) &&
          (type === "all" || p.type === type) &&
          (lang === "all" || p.langs.includes(lang)) &&
          p.fee <= fee &&
          (!today || p.today)
      ),
    [mood, type, lang, fee, today]
  );

  const pick = (id) => {
    setMood(mood === id ? null : id);
    document.getElementById("find").scrollIntoView();
  };

  return (
    <div>
      <div className="wrap">
        <header className="top">
          <div className="logo"><i></i>Mind Connect</div>
          <nav>
            <a href="#find">Find support</a>
            <a href="#how">How it works</a>
            <a href="#safety">Safety</a>
          </nav>
        </header>

        <div className="hero">
          <h1>Someone to talk to, when you need it.</h1>
          <p className="lead">
            Find a psychologist or a friendly conversation partner, see their fees and times, and book a session online.
          </p>
          <p className="q">What’s it been like lately?</p>
          <div className="chips">
            {MOODS.map((m) => (
              <button key={m.id} className="chip" aria-pressed={mood === m.id} onClick={() => pick(m.id)}>
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section id="find">
        <div className="wrap">
          <h2>Find your person</h2>
          <p className="sub">
            {mood ? `Showing people who often help with “${MOODS.find((m) => m.id === mood).label.toLowerCase()}”. ` : ""}
            Sample profiles shown for this preview.
          </p>
          <div className="filters">
            <label>Who
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="all">Everyone</option>
                <option value="psy">Psychologists</option>
                <option value="cp">Conversation partners</option>
              </select>
            </label>
            <label>Language
              <select value={lang} onChange={(e) => setLang(e.target.value)}>
                <option value="all">Any</option>
                {LANGS.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </label>
            <label>Max fee: ₹{fee}
              <input type="range" min="250" max="1200" step="50" value={fee} onChange={(e) => setFee(+e.target.value)} />
            </label>
            <label style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <input type="checkbox" checked={today} onChange={(e) => setToday(e.target.checked)} /> Available today
            </label>
            {mood && <button className="btn ghost" onClick={() => setMood(null)}>Clear feeling</button>}
          </div>

          {list.length ? (
            <div className="grid">
              {list.map((p) => <Card key={p.id} p={p} onBook={setBooking} />)}
            </div>
          ) : (
            <div className="empty">
              No one matches those filters. Try a higher fee, another language, or clear “Available today”.
            </div>
          )}
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <h2>How it works</h2>
          <ol className="steps">
            <li><b>Create an account</b>Sign up as someone seeking support, a provider, or an administrator.</li>
            <li><b>Search and compare</b>Filter by category, language, service type, fee and availability.</li>
            <li><b>Book a slot</b>Choose a free time and track the booking and payment status.</li>
            <li><b>Talk and share feedback</b>Start with secure text chat, then rate the session.</li>
          </ol>
          <div className="areas">
            <div><h3>For users</h3><p>Browse profiles, book and cancel sessions, and leave ratings after a completed session.</p></div>
            <div><h3>For providers</h3><p>Psychologists submit credentials for verification. Everyone manages their profile, fees and available slots.</p></div>
            <div><h3>For administrators</h3><p>Review applications, verify credentials, monitor bookings and payments, and moderate feedback.</p></div>
          </div>
        </div>
      </section>

      <section id="safety">
        <div className="wrap">
          <h2>Please read this</h2>
          <div className="note" style={{ marginTop: 14 }}>
            <b>Conversation partners listen; they do not diagnose or treat.</b> Only providers marked “Verified
            psychologist” offer qualified psychological services. Mind Connect is not a replacement for emergency care.
            If you or someone near you is in immediate danger, call 112. For mental-health support in India you can also
            call Tele-MANAS on 14416.
          </div>
          <p className="meta" style={{ marginTop: 14 }}>
            We ask for your consent before sharing details with a provider, and you can report any concern from a session.
          </p>
        </div>
      </section>

      <footer>
        <div className="wrap">
          Mind Connect · Online emotional support and psychological consultation · IMCA Semester VI project preview
        </div>
      </footer>

      {booking && <BookModal p={booking} onClose={() => setBooking(null)} />}
    </div>
  );
}
