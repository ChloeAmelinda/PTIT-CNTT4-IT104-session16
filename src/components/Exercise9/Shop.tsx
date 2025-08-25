import React, { useEffect, useMemo, useState } from "react";
import Navbar from './Navbar'
import ProductCard from './ProductCard'
import Cart from './Cart'
import { PRODUCTS, type Product } from './Product.data';
import {type CartItem, loadCart, saveCart } from './Shortage'

export default function ShopUI() {
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const [open, setOpen] = useState(false);

  // Đồng bộ localStorage mỗi khi cart thay đổi
  useEffect(() => saveCart(cart), [cart]);

  // Đếm tổng số lượng item trong cart (badge)
  const count = useMemo(() => cart.reduce((s, x) => s + x.qty, 0), [cart]);

  const addToCart = (p: Product) => {
    setCart((prev) => {
      const hit = prev.find((x) => x.id === p.id);
      const currentQty = hit?.qty ?? 0;
      // kiểm tra tồn kho
      if (currentQty + 1 > p.stock) {
        alert("Số lượng sản phẩm trong kho không đủ");
        return prev;
      }
      if (hit) return prev.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x));
      return [...prev, { id: p.id, qty: 1 }];
    });
  };

  const inc = (id: number) => {
    const prod = PRODUCTS.find((p) => p.id === id)!;
    setCart((prev) =>
      prev.map((x) => {
        if (x.id !== id) return x;
        if (x.qty + 1 > prod.stock) {
          alert("Số lượng sản phẩm trong kho không đủ");
          return x;
        }
        return { ...x, qty: x.qty + 1 };
      })
    );
  };

  const dec = (id: number) => {
    setCart((prev) => prev.map((x) => (x.id === id ? { ...x, qty: Math.max(1, x.qty - 1) } : x)));
  };

  const remove = (id: number) => setCart((prev) => prev.filter((x) => x.id !== id));

  return (
    <div style={{ background: "#f3f4f6", minHeight: "100vh" }}>
      <Navbar count={count} onToggle={() => setOpen((v) => !v)} />

      {/* Grid 4 cột tối đa */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: 16 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 24,
          }}
        >
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={addToCart} />
          ))}
        </div>
      </div>

      <Cart open={open} items={cart} products={PRODUCTS} onInc={inc} onDec={dec} onRemove={remove} />

      <p style={{ textAlign: "center", color: "#6b7280", fontStyle: "italic", paddingBottom: 24 }}>
        Giao diện danh sách sản phẩm / Giao diện giỏ hàng
      </p>
    </div>
  );
}
