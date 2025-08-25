import React, { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
};

export default function ShopUI() {
  // dữ liệu sản phẩm
  const PRODUCTS: Product[] = [
    { id: 1, name: "Điện thoại Samsung", price: 20000000 },
    { id: 2, name: "iPhone 14 Promax", price: 20500000 },
    { id: 3, name: "Oppo A9", price: 23000000 },
  ];

  // state giỏ hàng: chỉ lưu id và số lượng
  const [cart, setCart] = useState<{ id: number; qty: number }[]>([]);

  // thêm sản phẩm
  const addToCart = (p: Product) => {
    setCart((prev) => {
      const exist = prev.find((x) => x.id === p.id);
      if (exist) {
        return prev.map((x) =>
          x.id === p.id ? { ...x, qty: x.qty + 1 } : x
        );
      }
      return [...prev, { id: p.id, qty: 1 }];
    });
  };

  // tính tổng tiền
  const total = cart.reduce((sum, c) => {
    const prod = PRODUCTS.find((p) => p.id === c.id);
    return sum + (prod ? prod.price * c.qty : 0);
  }, 0);

  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <ul>
        {PRODUCTS.map((p) => (
          <li key={p.id}>
            {p.name} - {p.price.toLocaleString("vi-VN")} đ
            <button onClick={() => addToCart(p)}>Thêm</button>
          </li>
        ))}
      </ul>

      <h2>Giỏ hàng</h2>
      <ul>
        {cart.map((c) => {
          const prod = PRODUCTS.find((p) => p.id === c.id);
          return (
            <li key={c.id}>
              {prod?.name} x {c.qty}
            </li>
          );
        })}
      </ul>
      <p>Tổng tiền: {total.toLocaleString("vi-VN")} đ</p>
    </div>
  );
}
