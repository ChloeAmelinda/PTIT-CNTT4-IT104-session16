import React from "react";
import {type CartItem } from './Shortage';
import {type Product } from './Product.data'
import { formatVND } from './money'

type Props = {
  open: boolean;
  items: CartItem[];
  products: Product[];
  onInc: (id: number) => void;
  onDec: (id: number) => void;
  onRemove: (id: number) => void;
};

export default function Cart({ open, items, products, onInc, onDec, onRemove }: Props) {
  const list = items
    .map((ci) => ({ ...ci, product: products.find((p) => p.id === ci.id)! }))
    .filter((x) => x.product);

  const total = list.reduce((sum, it) => sum + it.product.price * it.qty, 0);

  return (
    <div style={{ ...styles.wrap, transform: open ? "scale(1)" : "scale(.98)", opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }}>
      <div style={styles.panel}>
        <div style={styles.head}>Cart</div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.1)" }} />
        <div style={styles.body}>
          {list.length === 0 ? (
            <p style={{ color: "#cbd5e1", textAlign: "center" }}>Chưa có sản phẩm nào.</p>
          ) : (
            list.map((it) => (
              <div key={it.id} style={styles.row}>
                {/* eslint-disable-next-line jsx-a11y/alt-text */}
                <img src={it.product.image} style={styles.avatar} />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.product.name}</div>
                  <div style={{ fontSize: 12, color: "#cbd5e1" }}>{formatVND(it.product.price)}</div>
                </div>
                <div style={styles.qty}>
                  <button onClick={() => onDec(it.id)} style={styles.iconBtn}>-</button>
                  <span style={{ width: 24, textAlign: "center" }}>{it.qty}</span>
                  <button onClick={() => onInc(it.id)} style={styles.iconBtn}>+</button>
                </div>
                <button onClick={() => onRemove(it.id)} style={{ ...styles.iconBtn, color: "#fca5a5" }}>🗑️</button>
              </div>
            ))
          )}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.1)" }} />
        <div style={styles.footer}>
          <span>Tổng tiền:</span>
          <b>{formatVND(total)}</b>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrap: {
    position: "fixed",
    right: 24,
    top: 72,
    transition: "all .2s ease",
  },
  panel: {
    width: 360,
    maxWidth: "92vw",
    background: "#000",
    color: "#fff",
    borderRadius: 12,
    border: "1px solid #374151",
    boxShadow: "0 12px 40px rgba(0,0,0,.35)",
  },
  head: { padding: "12px 16px", fontWeight: 600, fontSize: 18 },
  body: { maxHeight: "50vh", overflow: "auto", padding: 8 },
  row: { display: "flex", gap: 8, alignItems: "center", padding: 8, borderRadius: 8 },
  avatar: { width: 40, height: 40, borderRadius: "50%", objectFit: "contain", background: "#fff" },
  qty: { display: "flex", alignItems: "center", gap: 6 },
  iconBtn: {
    width: 28, height: 28, borderRadius: 8, background: "transparent",
    border: "1px solid rgba(255,255,255,.15)", color: "#fff", cursor: "pointer"
  },
  footer: { display: "flex", justifyContent: "space-between", padding: "12px 16px", fontSize: 14 },
};
