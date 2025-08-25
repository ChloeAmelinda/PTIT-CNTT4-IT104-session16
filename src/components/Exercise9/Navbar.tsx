import React from "react";

export default function Navbar({ count, onToggle }: { count: number; onToggle: () => void }) {
  return (
    <div style={{ background: "#f97316", color: "#fff", position: "sticky", top: 0, zIndex: 10 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "8px 16px", display: "flex", justifyContent: "space-between" }}>
        <nav style={{ display: "flex", gap: 16 }}>
          <a href="#" style={{ color: "#fff", textDecoration: "none", fontWeight: 600 }}>Trang chủ</a>
          <a href="#" style={{ color: "#fff", textDecoration: "none", fontWeight: 600 }}>Danh sách sản phẩm</a>
        </nav>
        <button onClick={onToggle} style={{ position: "relative", background: "rgba(0,0,0,.2)", color: "#fff", border: "none", borderRadius: 999, padding: "6px 10px", cursor: "pointer" }}>
          🛒 Giỏ hàng
          {count > 0 && (
            <span style={{ position: "absolute", top: -6, right: -6, background: "#ef4444", borderRadius: 999, padding: "0 6px", fontSize: 12, fontWeight: 700 }}>
              {count}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
