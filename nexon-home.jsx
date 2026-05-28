import { useState, useEffect } from "react";

export default function NexonHome() {
  const [scrolled, setScrolled] = useState(false);
  const [activeApp, setActiveApp] = useState(null);
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const target = 1247;
    const duration = 2000;
    const step = Math.ceil(target / (duration / 16));
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(current);
      if (current >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, []);

  const handleJoin = () => {
    if (email.trim()) { setJoined(true); setEmail(""); }
  };

  return (
    <div style={{ fontFamily: "'Barlow Condensed', sans-serif", background: "#0a0a0a", color: "#f0f0f0", maxWidth: "430px", margin: "0 auto", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 0; }
        .btn-red { background: #E63946; color: white; border: none; cursor: pointer; font-family: 'Bebas Neue', cursive; letter-spacing: 2px; transition: all 0.2s; }
        .btn-red:hover { background: #c1121f; transform: translateY(-1px); }
        .btn-red:active { transform: scale(0.97); }
        .btn-outline { background: transparent; color: #f0f0f0; border: 2px solid #2a2a2a; cursor: pointer; font-family: 'Bebas Neue', cursive; letter-spacing: 2px; transition: all 0.2s; }
        .btn-outline:hover { border-color: #E63946; color: #E63946; }
        .glow { box-shadow: 0 0 40px rgba(230,57,70,0.15); }
        .slide-up { animation: slideUp 0.6s ease forwards; opacity: 0; }
        .slide-up-2 { animation: slideUp 0.6s ease 0.15s forwards; opacity: 0; }
        .slide-up-3 { animation: slideUp 0.6s ease 0.3s forwards; opacity: 0; }
        .slide-up-4 { animation: slideUp 0.6s ease 0.45s forwards; opacity: 0; }
        @keyframes slideUp { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .float { animation: float 3s ease-in-out infinite; }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .pulse { animation: pulse 2s ease-in-out infinite; }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.6; } }
        .card-hover { transition: transform 0.2s, box-shadow 0.2s; cursor: pointer; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(230,57,70,0.2); }
        input { background: #1a1a1a; border: 1px solid #2a2a2a; color: #f0f0f0; font-family: 'Barlow Condensed', sans-serif; font-size: 15px; outline: none; transition: border 0.2s; }
        input:focus { border-color: #E63946; }
        .noise { position: fixed; top:0; left:0; width:100%; height:100%; pointer-events:none; opacity:0.025; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E"); z-index:999; }
        .marquee-track { display: flex; gap: 24px; animation: marquee 20s linear infinite; white-space: nowrap; }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .grid-bg { background-image: linear-gradient(rgba(230,57,70,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(230,57,70,0.04) 1px, transparent 1px); background-size: 40px 40px; }
      `}</style>

      <div className="noise" />

      {/* Sticky Nav */}
      <div style={{ position: "sticky", top: 0, zIndex: 100, padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", background: scrolled ? "rgba(10,10,10,0.95)" : "transparent", backdropFilter: scrolled ? "blur(10px)" : "none", borderBottom: scrolled ? "1px solid #1a1a1a" : "none", transition: "all 0.3s" }}>
        <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "22px", letterSpacing: "3px" }}>NEX<span style={{ color: "#E63946" }}>ON</span></div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button className="btn-outline" style={{ padding: "7px 16px", borderRadius: "6px", fontSize: "13px" }} onClick={() => setActiveApp("connect")}>CONNECT</button>
          <button className="btn-red" style={{ padding: "7px 16px", borderRadius: "6px", fontSize: "13px" }} onClick={() => setActiveApp("market")}>MARKET</button>
        </div>
      </div>

      {/* Hero */}
      <div className="grid-bg" style={{ padding: "48px 24px 56px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-60px", right: "-60px", width: "280px", height: "280px", borderRadius: "50%", background: "radial-gradient(circle, rgba(230,57,70,0.12), transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-40px", left: "-40px", width: "200px", height: "200px", borderRadius: "50%", background: "radial-gradient(circle, rgba(230,57,70,0.06), transparent 70%)", pointerEvents: "none" }} />

        <div className="slide-up" style={{ display: "inline-block", background: "#1a0a0a", border: "1px solid #3a1a1a", borderRadius: "20px", padding: "5px 14px", fontSize: "12px", color: "#E63946", fontWeight: 700, letterSpacing: "2px", marginBottom: "20px" }}>
          <span className="pulse" style={{ display: "inline-block", width: "6px", height: "6px", borderRadius: "50%", background: "#E63946", marginRight: "8px", verticalAlign: "middle" }} />
          NOW LIVE ON CAMPUS
        </div>

        <div className="slide-up-2" style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "58px", letterSpacing: "3px", lineHeight: 0.95, marginBottom: "20px" }}>
          THE<br />
          <span style={{ color: "#E63946" }}>STUDENT</span><br />
          UNIVERSE
        </div>

        <div className="slide-up-3" style={{ fontSize: "16px", color: "#888", lineHeight: 1.6, marginBottom: "32px", maxWidth: "320px" }}>
          NEXON is where students <strong style={{ color: "#f0f0f0" }}>connect, create & commerce.</strong> One world. Two powerful platforms. Built for campus life.
        </div>

        <div className="slide-up-4" style={{ display: "flex", gap: "10px", marginBottom: "40px" }}>
          <button className="btn-red" style={{ flex: 1, padding: "15px", borderRadius: "10px", fontSize: "18px" }} onClick={() => setActiveApp("market")}>🛍️ NEXON MARKET</button>
          <button className="btn-outline" style={{ flex: 1, padding: "15px", borderRadius: "10px", fontSize: "18px" }} onClick={() => setActiveApp("connect")}>🤝 NEXON CONNECT</button>
        </div>

        {/* Stats */}
        <div className="slide-up-4" style={{ display: "flex", gap: "0", background: "#111", border: "1px solid #1e1e1e", borderRadius: "12px", overflow: "hidden" }}>
          {[
            { val: `${count.toLocaleString()}+`, label: "Students" },
            { val: "200+", label: "Vendors" },
            { val: "5", label: "Campuses" },
          ].map(({ val, label }, i) => (
            <div key={label} style={{ flex: 1, padding: "16px 0", textAlign: "center", borderRight: i < 2 ? "1px solid #1e1e1e" : "none" }}>
              <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "24px", color: "#E63946" }}>{val}</div>
              <div style={{ fontSize: "11px", color: "#555", letterSpacing: "1px" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee */}
      <div style={{ background: "#E63946", padding: "10px 0", overflow: "hidden" }}>
        <div className="marquee-track">
          {[...Array(2)].map((_, j) => (
            ["BUY", "SELL", "CONNECT", "COLLAB", "DISCOVER", "CREATE", "NETWORK", "GROW", "HUSTLE", "BUILD"].map((word, i) => (
              <span key={`${j}-${i}`} style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "14px", letterSpacing: "3px", color: "rgba(255,255,255,0.9)" }}>
                {word} <span style={{ color: "rgba(255,255,255,0.4)", marginRight: "8px" }}>✦</span>
              </span>
            ))
          ))}
        </div>
      </div>

      {/* Two Platforms Section */}
      <div style={{ padding: "48px 20px" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "32px", letterSpacing: "3px" }}>TWO PLATFORMS.<br /><span style={{ color: "#E63946" }}>ONE WORLD.</span></div>
          <div style={{ fontSize: "14px", color: "#555", marginTop: "8px" }}>Login once. Access everything.</div>
        </div>

        {/* Market Card */}
        <div className="card-hover glow" onClick={() => setActiveApp("market")} style={{ background: "linear-gradient(135deg, #140a0a, #1a0808)", border: "1px solid #2a1010", borderRadius: "16px", padding: "24px", marginBottom: "16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
            <div>
              <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "26px", letterSpacing: "2px" }}>NEXON <span style={{ color: "#E63946" }}>MARKET</span></div>
              <div style={{ fontSize: "12px", color: "#555", letterSpacing: "2px" }}>THE STUDENT MARKETPLACE</div>
            </div>
            <div className="float" style={{ fontSize: "40px" }}>🛍️</div>
          </div>
          <div style={{ fontSize: "14px", color: "#888", lineHeight: 1.6, marginBottom: "20px" }}>
            Buy and sell anything — food, art, music, services, fashion. Student vendors. Real products. Campus delivery.
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
            {["🎨 Art", "🎵 Music", "🍛 Food", "👕 Fashion", "📄 Services"].map(tag => (
              <span key={tag} style={{ background: "#1a0a0a", border: "1px solid #2a1a1a", color: "#E63946", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: 600 }}>{tag}</span>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: "12px", color: "#555" }}>Only <strong style={{ color: "#E63946" }}>8%</strong> per sale. Keep the rest.</div>
            <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "16px", color: "#E63946", letterSpacing: "1px" }}>OPEN →</div>
          </div>
        </div>

        {/* Connect Card */}
        <div className="card-hover" onClick={() => setActiveApp("connect")} style={{ background: "linear-gradient(135deg, #0a0a14, #080814)", border: "1px solid #10102a", borderRadius: "16px", padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
            <div>
              <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "26px", letterSpacing: "2px" }}>NEXON <span style={{ color: "#4361ee" }}>CONNECT</span></div>
              <div style={{ fontSize: "12px", color: "#555", letterSpacing: "2px" }}>YOUR CAMPUS NETWORK</div>
            </div>
            <div className="float" style={{ fontSize: "40px", animationDelay: "1s" }}>🤝</div>
          </div>
          <div style={{ fontSize: "14px", color: "#888", lineHeight: 1.6, marginBottom: "20px" }}>
            Find your people. Collab with creators. Make friends, business partners, study groups — and more.
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
            {["👥 Friends", "💼 Partners", "🎯 Collabs", "💬 DMs", "❤️ More"].map(tag => (
              <span key={tag} style={{ background: "#0a0a1a", border: "1px solid #1a1a2a", color: "#4361ee", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: 600 }}>{tag}</span>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: "12px", color: "#555" }}>Matched by <strong style={{ color: "#4361ee" }}>interests</strong> & goals.</div>
            <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "16px", color: "#4361ee", letterSpacing: "1px" }}>OPEN →</div>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div style={{ padding: "0 20px 48px" }}>
        <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "28px", letterSpacing: "3px", marginBottom: "24px", textAlign: "center" }}>HOW <span style={{ color: "#E63946" }}>NEXON</span> WORKS</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {[
            { step: "01", icon: "📝", title: "Create your profile", desc: "Sign up with your student email. Tell us your interests and what you're looking for." },
            { step: "02", icon: "🔍", title: "Discover your campus", desc: "Browse NEXON Market for products or NEXON Connect to find your people." },
            { step: "03", icon: "🤝", title: "Connect & transact", desc: "Add friends, message directly, buy products, or list your own." },
            { step: "04", icon: "🚀", title: "Build your empire", desc: "Grow your brand, your network, and your bag — all within NEXON." },
          ].map(({ step, icon, title, desc }) => (
            <div key={step} style={{ display: "flex", gap: "16px", alignItems: "flex-start", background: "#111", border: "1px solid #1e1e1e", borderRadius: "12px", padding: "16px" }}>
              <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "28px", color: "#E63946", minWidth: "36px", lineHeight: 1 }}>{step}</div>
              <div>
                <div style={{ fontSize: "16px", fontWeight: 700, marginBottom: "4px" }}>{icon} {title}</div>
                <div style={{ fontSize: "13px", color: "#666", lineHeight: 1.5 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ padding: "0 20px 48px" }}>
        <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "28px", letterSpacing: "3px", marginBottom: "20px", textAlign: "center" }}>WHAT STUDENTS <span style={{ color: "#E63946" }}>SAY</span></div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {[
            { emoji: "🎨", name: "Tolu A.", tag: "@Tolu_Creates", text: "Sold 3 logo designs in my first week on NEXON Market. This is actually crazy 🔥" },
            { emoji: "🎵", name: "Kay O.", tag: "@ProdByKay", text: "Found my first artist collab through NEXON Connect. We already dropped a song 🎶" },
            { emoji: "🍛", name: "Chi N.", tag: "@Mama_Chi_Eats", text: "My campus catering blew up because of NEXON. 100+ orders in a month!" },
          ].map(({ emoji, name, tag, text }) => (
            <div key={tag} style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "12px", padding: "18px" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "12px" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#1a1a1a", border: "2px solid #2a2a2a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>{emoji}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "15px" }}>{name}</div>
                  <div style={{ fontSize: "12px", color: "#E63946" }}>{tag}</div>
                </div>
                <div style={{ marginLeft: "auto", color: "#E63946", fontSize: "16px" }}>★★★★★</div>
              </div>
              <div style={{ fontSize: "14px", color: "#888", lineHeight: 1.5, fontStyle: "italic" }}>"{text}"</div>
            </div>
          ))}
        </div>
      </div>

      {/* Waitlist / Join */}
      <div style={{ margin: "0 20px 48px", background: "linear-gradient(135deg, #140808, #0a0a14)", border: "1px solid #2a1a1a", borderRadius: "16px", padding: "28px 20px", textAlign: "center" }}>
        <div style={{ fontSize: "40px", marginBottom: "12px" }}>🚀</div>
        <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "28px", letterSpacing: "3px", marginBottom: "8px" }}>JOIN <span style={{ color: "#E63946" }}>NEXON</span> TODAY</div>
        <div style={{ fontSize: "14px", color: "#666", marginBottom: "24px", lineHeight: 1.5 }}>Be part of the student movement. Drop your email and we'll notify you the moment we launch on your campus.</div>
        {joined ? (
          <div style={{ background: "#0a1a0a", border: "1px solid #1a3a1a", borderRadius: "10px", padding: "16px", color: "#4CAF50", fontFamily: "'Bebas Neue', cursive", fontSize: "18px", letterSpacing: "2px" }}>✅ YOU'RE ON THE LIST!</div>
        ) : (
          <div style={{ display: "flex", gap: "10px" }}>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" style={{ flex: 1, padding: "13px 14px", borderRadius: "8px", fontSize: "14px" }} onKeyDown={e => e.key === "Enter" && handleJoin()} />
            <button className="btn-red" style={{ padding: "13px 20px", borderRadius: "8px", fontSize: "16px" }} onClick={handleJoin}>JOIN →</button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ borderTop: "1px solid #1a1a1a", padding: "28px 20px", textAlign: "center" }}>
        <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "32px", letterSpacing: "4px", marginBottom: "6px" }}>NEX<span style={{ color: "#E63946" }}>ON</span></div>
        <div style={{ fontSize: "12px", color: "#555", letterSpacing: "2px", marginBottom: "20px" }}>THE STUDENT UNIVERSE</div>
        <div style={{ display: "flex", justifyContent: "center", gap: "24px", marginBottom: "20px" }}>
          {["Market", "Connect", "About", "Contact"].map(link => (
            <span key={link} style={{ fontSize: "13px", color: "#555", cursor: "pointer", fontWeight: 600, letterSpacing: "1px" }}>{link}</span>
          ))}
        </div>
        <div style={{ fontSize: "12px", color: "#333" }}>© 2026 NEXON. Built by students, for students. 🇳🇬</div>
      </div>

      {/* App Launch Modal */}
      {activeApp && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }} onClick={() => setActiveApp(null)}>
          <div style={{ background: "#111", border: "1px solid #2a2a2a", borderRadius: "20px", padding: "32px 24px", width: "100%", maxWidth: "380px", textAlign: "center" }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: "64px", marginBottom: "16px" }}>{activeApp === "market" ? "🛍️" : "🤝"}</div>
            <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "26px", letterSpacing: "3px", marginBottom: "6px" }}>
              NEXON <span style={{ color: "#E63946" }}>{activeApp === "market" ? "MARKET" : "CONNECT"}</span>
            </div>
            <div style={{ fontSize: "14px", color: "#666", marginBottom: "28px", lineHeight: 1.5 }}>
              {activeApp === "market"
                ? "Browse and buy from student vendors, or list your own products and start earning."
                : "Find friends, collaborators, business partners and more based on your interests."}
            </div>
            <button className="btn-red" style={{ width: "100%", padding: "15px", borderRadius: "10px", fontSize: "20px", marginBottom: "10px" }}>
              ENTER {activeApp === "market" ? "MARKET" : "CONNECT"} →
            </button>
            <button className="btn-outline" style={{ width: "100%", padding: "13px", borderRadius: "10px", fontSize: "16px" }} onClick={() => setActiveApp(null)}>BACK TO HOME</button>
          </div>
        </div>
      )}
    </div>
  );
}
