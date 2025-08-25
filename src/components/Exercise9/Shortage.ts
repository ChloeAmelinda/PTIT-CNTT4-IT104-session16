export const CART_KEY = "cart_items_v1";

export type CartItem = {
  id: number; // product id
  qty: number;
};

export const loadCart = (): CartItem[] => {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

export const saveCart = (items: CartItem[]) => {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
};
