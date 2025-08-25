import React from "react";
import {type Product } from './Product.data'
import { formatVND } from './money'

type Props = {
  product: Product;
  onAdd: (p: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <div style={styles.card}>
      <div style={styles.thumbWrap}>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={product.image} style={styles.thumb} />
      </div>
      <h3 style={styles.name}>{product.name}</h3>
      <p style={styles.price}>{formatVND(product.price)}</p>
      <button onClick={() => onAdd(product)} style={styles.btn}>
        🛒 Thêm vào giỏ hàng
      </button>
      <p style={styles.stock}>Kho: {product.stock}</p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    boxShadow: "0 2px 6px rgba(0,0,0,.06)",
    padding: 16,
  },
  thumbWrap: { background: "#f9fafb", borderRadius: 10, aspectRatio: "4 / 3", overflow: "hidden" },
  thumb: { width: "100%", height: "100%", objectFit: "contain" },
  name: { fontSize: 15, fontWeight: 600, textAlign: "center", marginTop: 12 },
  price: { textAlign: "center", color: "#4b5563", fontStyle: "italic", margin: "6px 0 10px" },
  btn: {
    display: "block",
    margin: "0 auto",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "8px 14px",
    cursor: "pointer",
  },
  stock: { textAlign: "center", fontSize: 12, color: "#6b7280", marginTop: 8 },
};
