import { createContext, useContext, useEffect, useState } from "react";

/* cart items and search text, shared by the navbar and the pages */
export const Shop = createContext(null);
export const useShop = () => useContext(Shop);

const KEY = "focus-cart";
const same = (a, b) => a.id === b.id && a.size === b.size && a.color === b.color;

/* the cart is kept in the browser, so it survives a reload */
export function useCart() {
  const [items, setItems] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* storage is blocked */ }
  }, [items]);

  const addToCart = (product, qty = 1) => setItems((list) => (
    list.some((x) => same(x, product))
      ? list.map((x) => (same(x, product) ? { ...x, qty: x.qty + qty } : x))
      : [...list, { ...product, qty }]
  ));
  const setQty = (item, qty) => setItems((list) => list.map((x) => (same(x, item) ? { ...x, qty: Math.max(1, qty) } : x)));
  const removeItem = (item) => setItems((list) => list.filter((x) => !same(x, item)));
  const count = items.reduce((n, x) => n + x.qty, 0);

  return { items, count, addToCart, setQty, removeItem };
}
