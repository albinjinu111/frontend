import { useState } from "react";

export default function BookModal({ p, onClose }) {
  const [slot, setSlot] = useState(null);
  const [name, setName] = useState("");
  const [done, setDone] = useState(false);

  return (
    <div className="scrim" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={"Book " + p.name} onClick={(e) => e.stopPropagation()}>
        {done ? (
          <>
            <h2 className="sec-h">Request sent</h2>
            <div className="ok">
              {name || "Your"} session with {p.name} at {slot} is booked. Payment status: pending.
            </div>
            <p className="meta">
              This is a demo, so nothing is actually booked or charged. In the full platform you would see this under
              My sessions and could cancel according to platform rules.
            </p>
            <button className="btn" onClick={onClose}>Close</button>
          </>
        ) : (
          <>
            <h2 className="sec-h">Book {p.name}</h2>
            <p className="meta">
              {p.role} · ₹{p.fee} per session
              {p.type === "cp" ? " · cannot diagnose or treat mental-health conditions" : ""}
            </p>
            <p className="q" style={{ marginTop: 18 }}>Pick a time</p>
            <div className="slots">
              {p.slots.map((s) => (
                <button key={s} className="chip" aria-pressed={slot === s} onClick={() => setSlot(s)}>{s}</button>
              ))}
            </div>
            <label className="meta" style={{ display: "block", marginBottom: 18 }}>
              Your first name
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", marginTop: 4 }} />
            </label>
            <div className="row" style={{ justifyContent: "flex-end" }}>
              <button className="btn ghost" onClick={onClose}>Cancel</button>
              <button className="btn" disabled={!slot} style={{ opacity: slot ? 1 : 0.5 }} onClick={() => slot && setDone(true)}>
                Confirm booking
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
