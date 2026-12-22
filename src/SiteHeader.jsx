import React, { useState } from "react";
import { Search, User, Heart, ShoppingCart, Phone, Menu, X } from "lucide-react";
import { NAV, GSTIN, PHONE, PHONE_LINK } from "./Homepage.jsx";
import { useShop } from "./shop.js";
import "./SiteHeader.css";

/* The one navbar used on every page. */
export default function SiteHeader({ active, onSubmit }) {
  const { cart, query, setQuery } = useShop();
  const [menu, setMenu] = useState(false);
  const [finding, setFinding] = useState(false);

  return (
    <div className="sh">
      <div className="sh-top">
        <div className="sh-wrap">
          <span>GSTIN : {GSTIN}</span>
          <a href={PHONE_LINK}><Phone size={12} fill="currentColor" strokeWidth={0} /> {PHONE}</a>
        </div>
      </div>
      <header className="sh-header">
        <div className="sh-wrap sh-bar">
          <button className="sh-burger" aria-label="Menu" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
          <a href="#home" className="sh-brand" aria-label="Focus Shoes home">
            <span className="sh-brand__name">Focus</span>
            <span className="sh-brand__sub">Shoes</span>
            <span className="sh-brand__tag">Footwear, Bags &amp; Umbrella</span>
          </a>
          <nav className={"sh-nav" + (menu ? " is-open" : "")}>
            {NAV.map((n) => <a key={n} href={"#" + n.toLowerCase()} className={n === active ? "is-active" : ""} onClick={() => setMenu(false)}>{n}</a>)}
          </nav>
          <form className={"sh-search" + (finding ? " is-open" : "")} role="search" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
            <Search size={16} strokeWidth={1.8} />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for shoes, bags..." aria-label="Search" />
          </form>
          <div className="sh-icons">
            <button className="sh-searchbtn" aria-label="Search" onClick={() => setFinding(!finding)}><Search strokeWidth={1.6} /></button>
            <button aria-label="Account"><User strokeWidth={1.6} /></button>
            <button aria-label="Wishlist"><Heart strokeWidth={1.6} /></button>
            <button aria-label="Cart" className="sh-cart"><ShoppingCart strokeWidth={1.6} /><b>{cart}</b></button>
          </div>
        </div>
      </header>
    </div>
  );
}
