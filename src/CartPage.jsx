import React from "react";
import { ShoppingBag, Trash2, Minus, Plus, Phone, Truck, ArrowRight } from "lucide-react";
import { PHONE, PHONE_LINK } from "./Homepage.jsx";
import { rupee } from "./catalog.jsx";
import { useShop } from "./shop.js";
import "./CartPage.css";

const FREE_FROM = 999;

export default function CartPage() {
  const { items, count, setQty, removeItem } = useShop();
  const total = items.reduce((n, x) => n + x.price * x.qty, 0);

  return (
    <main className="ct">
      <h1>Your Cart</h1>
      {!items.length ? (
        <div className="ct-empty">
          <ShoppingBag size={52} strokeWidth={1.1} />
          <p>Your cart is empty.</p>
          <a href="#home" className="ct-btn">Continue Shopping <ArrowRight size={16} /></a>
        </div>
      ) : (
        <div className="ct-grid">
          <ul className="ct-list">
            {items.map((x) => (
              <li key={[x.id, x.size, x.color].join("|")}>
                <a href={x.href} className="ct-img"><img src={x.img} alt={x.name} /></a>
                <div className="ct-info">
                  <h2><a href={x.href}>{x.name}</a></h2>
                  <p>{[x.size && "Size " + x.size, x.color].filter(Boolean).join(" · ")}</p>
                  <b>{rupee(x.price)}</b>
                </div>
                <div className="ct-qty">
                  <button aria-label={"Less " + x.name} onClick={() => setQty(x, x.qty - 1)}><Minus size={14} /></button>
                  <span>{x.qty}</span>
                  <button aria-label={"More " + x.name} onClick={() => setQty(x, x.qty + 1)}><Plus size={14} /></button>
                </div>
                <strong>{rupee(x.price * x.qty)}</strong>
                <button className="ct-remove" aria-label={"Remove " + x.name} onClick={() => removeItem(x)}><Trash2 size={18} strokeWidth={1.6} /></button>
              </li>
            ))}
          </ul>

          <aside className="ct-sum">
            <h2>Order Summary</h2>
            <p><span>Items</span><span>{count}</span></p>
            <p><span>Subtotal</span><span>{rupee(total)}</span></p>
            <p><span>Delivery</span><span>{total > FREE_FROM ? "Free" : "Confirmed on call"}</span></p>
            <p className="ct-total"><span>Total</span><span>{rupee(total)}</span></p>
            {total <= FREE_FROM && <p className="ct-hint"><Truck size={16} strokeWidth={1.6} /> Free delivery on orders above {rupee(FREE_FROM)}</p>}
            <a href={PHONE_LINK} className="ct-btn"><Phone size={15} /> Call to Order</a>
            <small>Online payment is not available yet. Call {PHONE} to place your order.</small>
            <a href="#home" className="ct-more">Continue Shopping</a>
          </aside>
        </div>
      )}
    </main>
  );
}
