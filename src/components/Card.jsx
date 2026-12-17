export default function Card({ p, onBook }) {
  const initials = p.name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("");
  return (
    <article className={"card " + p.type}>
      <div className="row" style={{ justifyContent: "flex-start", gap: 14 }}>
        <div className="av" aria-hidden="true">{initials}</div>
        <div>
          <h3>{p.name}</h3>
          <p className="meta">{p.role} · {p.exp} yrs</p>
        </div>
      </div>
      <div>
        <span className="tag">{p.type === "psy" ? "Verified psychologist" : "Non-clinical support"}</span>
      </div>
      <p style={{ margin: 0 }}>{p.bio}</p>
      <p className="meta">{p.svc} · {p.langs.join(", ")}</p>
      <div className="row" style={{ marginTop: "auto" }}>
        <div>
          <span className="fee">₹{p.fee}</span> <span className="meta">per session</span>
        </div>
        <button className="btn" onClick={() => onBook(p)}>Book a slot</button>
      </div>
    </article>
  );
}
