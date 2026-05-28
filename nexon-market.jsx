import { useState } from "react";

const products = [
  { id: 1, name: "Custom Portrait Art", seller: "Tolu_Creates", price: 3500, category: "Art", image: "🎨", rating: 4.8, sold: 23, description: "Hand-drawn digital portrait from your photo. Delivered in 48hrs." },
  { id: 2, name: "Afrobeat Type Beat", seller: "ProdByKay", price: 5000, category: "Music", image: "🎵", rating: 4.9, sold: 41, description: "Exclusive afrobeat instrumental. WAV + MP3 included." },
  { id: 3, name: "Jollof Rice (Party Pack)", seller: "Mama_Chi_Eats", price: 2500, category: "Food", image: "🍛", rating: 5.0, sold: 87, description: "Best jollof on campus. Pre-order by 12pm, pick up by 6pm." },
  { id: 4, name: "CV & Cover Letter Design", seller: "OfficialFredd", price: 1500, category: "Services", image: "📄", rating: 4.7, sold: 56, description: "ATS-friendly CV design. 24hr turnaround guaranteed." },
  { id: 5, name: "Vintage Oversized Tee", seller: "ThreadsByZara", price: 4000, category: "Fashion", image: "👕", rating: 4.6, sold: 34, description: "Y2K aesthetic. Sizes S-XL. DM for custom prints." },
  { id: 6, name: "Logo Design Package", seller: "Tolu_Creates", price: 8000, category: "Art", image: "✏️", rating: 4.9, sold: 19, description: "Full brand identity — logo, colors, fonts. 3 revisions included." },
  { id: 7, name: "Midnight Drill Beat", seller: "ProdByKay", price: 3000, category: "Music", image: "🎶", rating: 4.8, sold: 28, description: "Dark UK drill type beat. Non-exclusive lease." },
  { id: 8, name: "Sharwarma Combo", seller: "FastBitesNG", price: 1800, category: "Food", image: "🌯", rating: 4.7, sold: 112, description: "Chicken sharwarma + chips + drink. Campus delivery available." },
  { id: 9, name: "Photography Session", seller: "LensOfJide", price: 12000, category: "Services", image: "📸", rating: 5.0, sold: 15, description: "1hr shoot on campus. 20 edited photos delivered same day." },
  { id: 10, name: "Crochet Bucket Hat", seller: "ThreadsByZara", price: 3500, category: "Fashion", image: "🧶", rating: 4.9, sold: 44, description: "Handmade crochet. Custom colors available. 5-7 day delivery." },
];

const categories = ["All", "Art", "Music", "Food", "Services", "Fashion"];

const CartIcon = ({ count }) => (
  <div style={{ position: "relative", cursor: "pointer" }}>
    <span style={{ fontSize: "22px" }}>🛍️</span>
    {count > 0 && (
      <span style={{
        position: "absolute", top: "-8px", right: "-8px",
        background: "#E63946", color: "#fff", borderRadius: "50%",
        width: "18px", height: "18px", fontSize: "11px",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontWeight: "800", fontFamily: "'Bebas Neue', cursive"
      }}>{count}</span>
    )}
  </div>
);

export default function NexonMarket() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [showProduct, setShowProduct] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [showSell, setShowSell] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: "", price: "", category: "Art", description: "" });
  const [activeTab, setActiveTab] = useState("market");

  const filtered = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.seller.toLowerCase().includes(search.toLowerCase()))
  );

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const nexonCut = Math.round(cartTotal * 0.08);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const placeOrder = () => {
    setOrderPlaced(true);
    setCart([]);
    setTimeout(() => { setOrderPlaced(false); setShowCheckout(false); setShowCart(false); }, 3000);
  };

  return (
    <div style={{
      fontFamily: "'Barlow Condensed', sans-serif",
      background: "#0a0a0a",
      minHeight: "100vh",
      color: "#f0f0f0",
      maxWidth: "430px",
      margin: "0 auto",
      position: "relative",
      overflow: "hidden"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 0; }
        .card-hover { transition: transform 0.2s, box-shadow 0.2s; }
        .card-hover:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(230,57,70,0.25); }
        .btn-red { background: #E63946; color: white; border: none; cursor: pointer; font-family: 'Bebas Neue', cursive; letter-spacing: 1px; transition: background 0.2s, transform 0.1s; }
        .btn-red:hover { background: #c1121f; }
        .btn-red:active { transform: scale(0.97); }
        .btn-outline { background: transparent; color: #E63946; border: 2px solid #E63946; cursor: pointer; font-family: 'Bebas Neue', cursive; letter-spacing: 1px; transition: all 0.2s; }
        .btn-outline:hover { background: #E63946; color: white; }
        .tag { background: #1a1a1a; border: 1px solid #2a2a2a; color: #aaa; padding: 5px 14px; border-radius: 20px; font-size: 13px; cursor: pointer; transition: all 0.2s; font-family: 'Barlow Condensed', sans-serif; font-weight: 600; letter-spacing: 0.5px; }
        .tag.active { background: #E63946; border-color: #E63946; color: white; }
        input, textarea { background: #1a1a1a; border: 1px solid #2a2a2a; color: #f0f0f0; font-family: 'Barlow Condensed', sans-serif; font-size: 15px; outline: none; transition: border 0.2s; }
        input:focus, textarea:focus { border-color: #E63946; }
        .slide-up { animation: slideUp 0.3s ease; }
        @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .fade-in { animation: fadeIn 0.3s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.97); } to { opacity: 1; transform: scale(1); } }
        .noise { position: fixed; top:0; left:0; width:100%; height:100%; pointer-events:none; opacity:0.03; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E"); z-index:999; }
      `}</style>

      <div className="noise" />

      {/* Header */}
      <div style={{ padding: "16px 20px 12px", borderBottom: "1px solid #1a1a1a", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#0a0a0a", position: "sticky", top: 0, zIndex: 100 }}>
        <div>
          <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "28px", letterSpacing: "3px", lineHeight: 1 }}>
            NEXON <span style={{ color: "#E63946" }}>MARKET</span>
          </div>
          <div style={{ fontSize: "11px", color: "#555", letterSpacing: "2px", fontWeight: 600 }}>THE STUDENT MARKETPLACE</div>
        </div>
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <div onClick={() => setShowSell(true)} style={{ cursor: "pointer", background: "#E63946", padding: "6px 14px", borderRadius: "4px", fontSize: "13px", fontFamily: "'Bebas Neue', cursive", letterSpacing: "1px" }}>+ SELL</div>
          <div onClick={() => setShowCart(true)}><CartIcon count={cartCount} /></div>
        </div>
      </div>

      {/* Nav Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid #1a1a1a" }}>
        {["market", "my orders", "profile"].map(tab => (
          <div key={tab} onClick={() => setActiveTab(tab)} style={{
            flex: 1, textAlign: "center", padding: "12px 0", fontSize: "12px",
            fontFamily: "'Bebas Neue', cursive", letterSpacing: "2px",
            color: activeTab === tab ? "#E63946" : "#555",
            borderBottom: activeTab === tab ? "2px solid #E63946" : "2px solid transparent",
            cursor: "pointer", transition: "all 0.2s", textTransform: "uppercase"
          }}>{tab}</div>
        ))}
      </div>

      {activeTab === "market" && (
        <div style={{ padding: "16px 16px 80px" }}>
          {/* Search */}
          <div style={{ position: "relative", marginBottom: "16px" }}>
            <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products or sellers..."
              style={{ width: "100%", padding: "12px 16px 12px 38px", borderRadius: "8px", fontSize: "15px" }} />
          </div>

          {/* Categories */}
          <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "12px", marginBottom: "16px" }}>
            {categories.map(cat => (
              <button key={cat} className={`tag ${activeCategory === cat ? "active" : ""}`} onClick={() => setActiveCategory(cat)}>{cat}</button>
            ))}
          </div>

          {/* Banner */}
          <div style={{ background: "linear-gradient(135deg, #1a0a0a, #2a0a0a)", border: "1px solid #3a1a1a", borderRadius: "12px", padding: "20px", marginBottom: "20px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: "-10px", top: "-10px", fontSize: "80px", opacity: 0.15 }}>🛒</div>
            <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "22px", letterSpacing: "2px", color: "#E63946" }}>STUDENT ECONOMY</div>
            <div style={{ fontSize: "13px", color: "#aaa", marginTop: "4px", lineHeight: 1.4 }}>Buy & sell within your campus community. NEXON takes only 8% per sale.</div>
            <div style={{ display: "flex", gap: "20px", marginTop: "14px" }}>
              {[["500+", "Students"], ["200+", "Products"], ["8%", "Our Cut"]].map(([val, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "20px", color: "#E63946" }}>{val}</div>
                  <div style={{ fontSize: "11px", color: "#666", letterSpacing: "1px" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Section Title */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
            <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "18px", letterSpacing: "2px" }}>
              {activeCategory === "All" ? "ALL PRODUCTS" : activeCategory.toUpperCase()} <span style={{ color: "#E63946" }}>({filtered.length})</span>
            </div>
            <div style={{ fontSize: "12px", color: "#555", letterSpacing: "1px" }}>SORT: POPULAR</div>
          </div>

          {/* Products Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {filtered.map(product => (
              <div key={product.id} className="card-hover" onClick={() => setShowProduct(product)}
                style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "10px", overflow: "hidden", cursor: "pointer" }}>
                <div style={{ background: "#1a1a1a", height: "100px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "48px", position: "relative" }}>
                  {product.image}
                  <div style={{ position: "absolute", top: "8px", right: "8px", background: "#E63946", borderRadius: "4px", padding: "2px 6px", fontSize: "10px", fontFamily: "'Bebas Neue', cursive", letterSpacing: "1px" }}>{product.category}</div>
                </div>
                <div style={{ padding: "10px" }}>
                  <div style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.2, marginBottom: "4px" }}>{product.name}</div>
                  <div style={{ fontSize: "11px", color: "#E63946", marginBottom: "6px" }}>@{product.seller}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "17px", color: "#fff" }}>₦{product.price.toLocaleString()}</div>
                    <div style={{ fontSize: "11px", color: "#555" }}>⭐ {product.rating}</div>
                  </div>
                  <div style={{ fontSize: "11px", color: "#444", marginTop: "2px" }}>{product.sold} sold</div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "60px 20px", color: "#444" }}>
              <div style={{ fontSize: "48px", marginBottom: "12px" }}>🔍</div>
              <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "20px", letterSpacing: "2px" }}>NO PRODUCTS FOUND</div>
            </div>
          )}
        </div>
      )}

      {activeTab === "my orders" && (
        <div style={{ padding: "30px 20px", textAlign: "center" }}>
          <div style={{ fontSize: "64px", marginBottom: "16px" }}>📦</div>
          <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "22px", letterSpacing: "2px", marginBottom: "8px" }}>YOUR ORDERS</div>
          <div style={{ color: "#555", fontSize: "14px", lineHeight: 1.5 }}>No orders yet. Start shopping from your campus community!</div>
          <button className="btn-red" onClick={() => setActiveTab("market")} style={{ marginTop: "20px", padding: "12px 28px", borderRadius: "6px", fontSize: "16px" }}>BROWSE MARKET</button>
        </div>
      )}

      {activeTab === "profile" && (
        <div style={{ padding: "24px 20px" }}>
          <div style={{ textAlign: "center", marginBottom: "24px" }}>
            <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "#1a1a1a", border: "3px solid #E63946", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "36px", margin: "0 auto 12px" }}>👤</div>
            <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "22px", letterSpacing: "2px" }}>YOUR PROFILE</div>
            <div style={{ fontSize: "13px", color: "#555" }}>@username · Student Vendor</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "20px" }}>
            {[["0", "Listings"], ["0", "Sales"], ["₦0", "Earned"], ["0", "Reviews"]].map(([val, label]) => (
              <div key={label} style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "10px", padding: "16px", textAlign: "center" }}>
                <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "24px", color: "#E63946" }}>{val}</div>
                <div style={{ fontSize: "12px", color: "#555", letterSpacing: "1px" }}>{label}</div>
              </div>
            ))}
          </div>
          <button className="btn-red" onClick={() => setShowSell(true)} style={{ width: "100%", padding: "14px", borderRadius: "8px", fontSize: "18px" }}>+ LIST A PRODUCT</button>
        </div>
      )}

      {/* Bottom Nav */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "430px", background: "#0a0a0a", borderTop: "1px solid #1a1a1a", display: "flex", padding: "10px 0 14px", zIndex: 100 }}>
        {[["🏪", "Market", "market"], ["📦", "Orders", "my orders"], ["👤", "Profile", "profile"]].map(([icon, label, tab]) => (
          <div key={tab} onClick={() => setActiveTab(tab)} style={{ flex: 1, textAlign: "center", cursor: "pointer" }}>
            <div style={{ fontSize: "22px" }}>{icon}</div>
            <div style={{ fontSize: "10px", fontFamily: "'Bebas Neue', cursive", letterSpacing: "1px", color: activeTab === tab ? "#E63946" : "#444", marginTop: "2px" }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Product Modal */}
      {showProduct && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={() => setShowProduct(null)}>
          <div className="slide-up" style={{ background: "#111", borderRadius: "16px 16px 0 0", width: "100%", maxWidth: "430px", padding: "24px 20px 36px", border: "1px solid #1e1e1e" }} onClick={e => e.stopPropagation()}>
            <div style={{ width: "40px", height: "4px", background: "#2a2a2a", borderRadius: "2px", margin: "0 auto 20px" }} />
            <div style={{ fontSize: "72px", textAlign: "center", marginBottom: "16px" }}>{showProduct.image}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
              <div style={{ fontSize: "20px", fontWeight: 700, flex: 1 }}>{showProduct.name}</div>
              <div style={{ background: "#E63946", padding: "3px 10px", borderRadius: "4px", fontSize: "12px", fontFamily: "'Bebas Neue', cursive", letterSpacing: "1px", marginLeft: "12px" }}>{showProduct.category}</div>
            </div>
            <div style={{ fontSize: "13px", color: "#E63946", marginBottom: "8px" }}>@{showProduct.seller}</div>
            <div style={{ fontSize: "13px", color: "#888", marginBottom: "16px", lineHeight: 1.5 }}>{showProduct.description}</div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
              <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "28px" }}>₦{showProduct.price.toLocaleString()}</div>
              <div style={{ fontSize: "13px", color: "#555" }}>⭐ {showProduct.rating} · {showProduct.sold} sold</div>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button className="btn-outline" style={{ flex: 1, padding: "14px", borderRadius: "8px", fontSize: "16px" }} onClick={() => setShowProduct(null)}>BACK</button>
              <button className="btn-red" style={{ flex: 2, padding: "14px", borderRadius: "8px", fontSize: "18px" }} onClick={() => { addToCart(showProduct); setShowProduct(null); }}>ADD TO CART 🛒</button>
            </div>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      {showCart && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={() => setShowCart(false)}>
          <div className="slide-up" style={{ background: "#111", borderRadius: "16px 16px 0 0", width: "100%", maxWidth: "430px", padding: "24px 20px 36px", maxHeight: "80vh", overflowY: "auto", border: "1px solid #1e1e1e" }} onClick={e => e.stopPropagation()}>
            <div style={{ width: "40px", height: "4px", background: "#2a2a2a", borderRadius: "2px", margin: "0 auto 20px" }} />
            <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "22px", letterSpacing: "2px", marginBottom: "16px" }}>YOUR CART <span style={{ color: "#E63946" }}>({cartCount})</span></div>
            {cart.length === 0 ? (
              <div style={{ textAlign: "center", padding: "30px 0", color: "#444" }}>
                <div style={{ fontSize: "48px", marginBottom: "10px" }}>🛒</div>
                <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "16px", letterSpacing: "2px" }}>CART IS EMPTY</div>
              </div>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #1a1a1a" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ fontSize: "28px" }}>{item.image}</div>
                      <div>
                        <div style={{ fontSize: "14px", fontWeight: 600 }}>{item.name}</div>
                        <div style={{ fontSize: "12px", color: "#E63946" }}>@{item.seller}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "16px" }}>₦{(item.price * item.qty).toLocaleString()}</div>
                      <div onClick={() => removeFromCart(item.id)} style={{ fontSize: "11px", color: "#E63946", cursor: "pointer", letterSpacing: "1px" }}>REMOVE</div>
                    </div>
                  </div>
                ))}
                <div style={{ padding: "16px 0", borderTop: "1px solid #2a2a2a", marginTop: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#666", marginBottom: "6px" }}>
                    <span>Subtotal</span><span>₦{cartTotal.toLocaleString()}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#E63946", marginBottom: "10px" }}>
                    <span>NEXON fee (8%)</span><span>₦{nexonCut.toLocaleString()}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Bebas Neue', cursive", fontSize: "20px" }}>
                    <span>TOTAL</span><span>₦{cartTotal.toLocaleString()}</span>
                  </div>
                </div>
                <button className="btn-red" style={{ width: "100%", padding: "14px", borderRadius: "8px", fontSize: "18px" }} onClick={() => { setShowCart(false); setShowCheckout(true); }}>CHECKOUT →</button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", zIndex: 300, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div className="slide-up" style={{ background: "#111", borderRadius: "16px 16px 0 0", width: "100%", maxWidth: "430px", padding: "24px 20px 36px", border: "1px solid #1e1e1e" }}>
            <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "22px", letterSpacing: "2px", marginBottom: "20px" }}>CHECKOUT <span style={{ color: "#E63946" }}>💳</span></div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
              <input placeholder="Full Name" style={{ padding: "12px 14px", borderRadius: "8px", width: "100%" }} />
              <input placeholder="Phone Number" style={{ padding: "12px 14px", borderRadius: "8px", width: "100%" }} />
              <input placeholder="Delivery Address / Campus Location" style={{ padding: "12px 14px", borderRadius: "8px", width: "100%" }} />
              <div style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px", padding: "14px", fontSize: "14px", color: "#888" }}>💳 Card/Transfer payment — powered by Paystack</div>
            </div>
            <div style={{ background: "#0d0d0d", borderRadius: "8px", padding: "14px", marginBottom: "20px", border: "1px solid #1e1e1e" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Bebas Neue', cursive", fontSize: "18px" }}>
                <span>TOTAL TO PAY</span>
                <span style={{ color: "#E63946" }}>₦{cartTotal.toLocaleString()}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button className="btn-outline" style={{ flex: 1, padding: "14px", borderRadius: "8px", fontSize: "16px" }} onClick={() => setShowCheckout(false)}>BACK</button>
              <button className="btn-red" style={{ flex: 2, padding: "14px", borderRadius: "8px", fontSize: "18px" }} onClick={placeOrder}>PAY NOW 🔒</button>
            </div>
          </div>
        </div>
      )}

      {/* Order Success */}
      {orderPlaced && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.95)", zIndex: 400, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
          <div className="fade-in" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "80px", marginBottom: "16px" }}>✅</div>
            <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "28px", letterSpacing: "3px", color: "#E63946" }}>ORDER PLACED!</div>
            <div style={{ fontSize: "14px", color: "#888", marginTop: "8px" }}>Your seller will be notified. NEXON handles the rest.</div>
          </div>
        </div>
      )}

      {/* Sell Modal */}
      {showSell && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", zIndex: 300, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div className="slide-up" style={{ background: "#111", borderRadius: "16px 16px 0 0", width: "100%", maxWidth: "430px", padding: "24px 20px 36px", border: "1px solid #1e1e1e" }}>
            <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "22px", letterSpacing: "2px", marginBottom: "6px" }}>LIST A PRODUCT <span style={{ color: "#E63946" }}>🏷️</span></div>
            <div style={{ fontSize: "12px", color: "#555", marginBottom: "20px", letterSpacing: "1px" }}>NEXON TAKES 8% PER SALE. YOU KEEP THE REST.</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
              <input placeholder="Product Name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} style={{ padding: "12px 14px", borderRadius: "8px", width: "100%" }} />
              <input placeholder="Price (₦)" type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} style={{ padding: "12px 14px", borderRadius: "8px", width: "100%" }} />
              <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                style={{ padding: "12px 14px", borderRadius: "8px", width: "100%", background: "#1a1a1a", border: "1px solid #2a2a2a", color: "#f0f0f0", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "15px" }}>
                {["Art", "Music", "Food", "Services", "Fashion"].map(c => <option key={c}>{c}</option>)}
              </select>
              <textarea placeholder="Describe your product..." value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                style={{ padding: "12px 14px", borderRadius: "8px", width: "100%", height: "80px", resize: "none" }} />
              <div style={{ background: "#1a1a1a", border: "2px dashed #2a2a2a", borderRadius: "8px", padding: "20px", textAlign: "center", color: "#555", fontSize: "13px", cursor: "pointer" }}>
                📷 TAP TO ADD PHOTO
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button className="btn-outline" style={{ flex: 1, padding: "14px", borderRadius: "8px", fontSize: "16px" }} onClick={() => setShowSell(false)}>CANCEL</button>
              <button className="btn-red" style={{ flex: 2, padding: "14px", borderRadius: "8px", fontSize: "18px" }} onClick={() => setShowSell(false)}>LIST PRODUCT ✓</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
