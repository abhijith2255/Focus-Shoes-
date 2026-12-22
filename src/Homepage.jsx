import React, { useState, useLayoutEffect, useRef } from "react";
import {
  Heart, Truck, BadgeCheck, CreditCard, RotateCcw, ArrowRight, Star, ShoppingBag, Mail,
} from "lucide-react";
import { useShop } from "./shop.js";
import { flyToCart } from "./flyToCart.js";
import "./Homepage.css";

/* Replace images by dropping a new file with the SAME name into /public/images */
const IMG = { logo: "/images/logo.png", hero: "/images/hero.jpg" };

/* ---- change these for the client ---- */
export const GSTIN = "32ADAPN7725J12K";
export const PHONE = "09447091210";
export const PHONE_LINK = "tel:+919447091210";
export const ADDRESS = ["Carmel Building, R.S. Road,", "Aluva, Ernakulam,", "Kerala - 683 101"];
export const SOCIAL = { instagram: "#", facebook: "#", youtube: "#" };

export function YtIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="currentColor" />
      <path d="M10 9l5 3-5 3z" fill="#ecebe9" />
    </svg>
  );
}

export const NAV = ["Home", "Men", "Women", "Kids", "Bags", "Umbrellas", "Offers"];

const CATS = [
  { img: "/images/cat1.jpg", a: "Men", b: "Footwear" },
  { img: "/images/cat2.jpg", a: "Women", b: "Footwear" },
  { img: "/images/cat3.jpg", a: "Kids", b: "Footwear" },
  { img: "/images/cat4.jpg", a: "Bags", b: "Collection" },
  { img: "/images/cat5.jpg", a: "Umbrellas", b: "Collection" },
];

const PERKS = [
  { icon: Truck, a: "Fast Delivery", b: "Across India" },
  { icon: BadgeCheck, a: "Genuine Products", b: "Assured Quality", light: true },
  { icon: CreditCard, a: "Secure", b: "Payments" },
  { icon: RotateCcw, a: "Easy", b: "Returns" },
];

const COLLECTIONS = [
  { img: "/images/coll1.jpg", a: "Men’s", b: "Collection" },
  { img: "/images/coll2.jpg", a: "Women’s", b: "Collection" },
  { img: "/images/coll3.jpg", a: "Bags", b: "Collection" },
];

export const BEST = [
  { img: "/images/best1.jpg", t: "Casual Sneakers", r: "4.8", n: "320", p: "₹2,499" },
  { img: "/images/best2.jpg", t: "Men’s Sandals", r: "4.7", n: "286", p: "₹1,299" },
  { img: "/images/best3.jpg", t: "Women’s Heels", r: "4.8", n: "194", p: "₹1,899" },
  { img: "/images/best4.jpg", t: "Daily Backpack", r: "4.7", n: "155", p: "₹2,199" },
];

export const QUICK = ["About Us", "Contact Us", "FAQ", "Track Order"];
export const SHOP = ["Men", "Women", "Kids", "Bags", "Umbrellas"];

export default function Homepage() {
  const { addToCart, query } = useShop();
  const [wish, setWish] = useState({});
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const page = useRef(null);

  // scale the designs to the full screen width (no side gaps):
  // desktop design is 1024px wide, phone design is 533px wide.
  // 641px to 1000px (tablet) uses the fluid layout in Homepage.css.
  useLayoutEffect(() => {
    const fit = () => {
      const w = document.documentElement.clientWidth;
      page.current.style.zoom = window.innerWidth > 1000 ? w / 1024 : window.innerWidth <= 640 ? w / 533 : 1;
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const subscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    // connect to your newsletter API here
    setSent(true); setEmail("");
  };

  return (
    <div className="fs" id="home" ref={page}>
      {/* hero */}
      <section className="fs-hero" style={{ backgroundImage: `url(${IMG.hero})` }}>
        <div className="fs-hero__in">
          <h1>Footwear,<br className="fs-br-m" /> Bags &amp;<br />Umbrellas</h1>
          <p>A stylish collection for everyday<br />comfort and every occasion.</p>
          <a href="#featured" className="fs-btn fs-btn--red">Shop Now <ArrowRight size={16} strokeWidth={2} /></a>
          <div className="fs-dots"><i className="on" /><i /><i /></div>
        </div>
      </section>

      {/* categories */}
      <section className="fs-cats">
        {CATS.map((c) => (
          <a href={["Men", "Women", "Kids", "Bags", "Umbrellas"].includes(c.a) ? "#" + c.a.toLowerCase() : "#featured"} className="fs-cat" key={c.a} id={["Men", "Women", "Kids", "Bags", "Umbrellas"].includes(c.a) ? undefined : c.a.toLowerCase()}>
            <img src={c.img} alt={c.a + " " + c.b} />
            <span className="fs-cat__t"><b>{c.a}</b>{c.b}</span>
            <span className="fs-cat__go"><ArrowRight size={14} strokeWidth={2} /></span>
          </a>
        ))}
      </section>

      {/* perks */}
      <ul className="fs-perks">
        {PERKS.map((p) => (
          <li key={p.a}>
            <p.icon size={42} strokeWidth={1.3} />
            <span><b>{p.a}</b><em className={p.light ? "light" : ""}>{p.b}</em></span>
          </li>
        ))}
      </ul>

      {/* featured collections */}
      <section className="fs-sec" id="featured">
        <h2>Featured Collections</h2>
        <div className="fs-colls">
          {COLLECTIONS.map((c) => (
            <a href={c.a === "Men’s" ? "#men" : c.a === "Women’s" ? "#women" : c.a === "Bags" ? "#bags" : "#best"} className="fs-coll" key={c.a}>
              <img src={c.img} alt={c.a + " " + c.b} />
              <span className="fs-coll__t">{c.a}<br />{c.b}</span>
              <span className="fs-coll__go"><ArrowRight size={16} strokeWidth={2} /></span>
            </a>
          ))}
        </div>
      </section>

      {/* best sellers */}
      <section className="fs-sec fs-sec--best" id="best">
        <h2>Best Sellers</h2>
        <div className="fs-best">
          {BEST.map((b, i) => [b, i]).filter(([b]) => b.t.toLowerCase().includes(query.trim().toLowerCase())).map(([b, i]) => (
            <article className="fs-prod" key={b.t}>
              <button className={"fs-prod__heart" + (wish[i] ? " on" : "")} aria-label="Add to wishlist" onClick={() => setWish({ ...wish, [i]: !wish[i] })}>
                <Heart size={19} strokeWidth={1.7} fill={wish[i] ? "currentColor" : "none"} />
              </button>
              <a href={"#product/home/best" + (i + 1)}><img src={b.img} alt={b.t} /></a>
              <h3><a href={"#product/home/best" + (i + 1)}>{b.t}</a></h3>
              <p className="fs-prod__r"><Star size={14} fill="#f5b324" strokeWidth={0} /> {b.r} <span>({b.n})</span></p>
              <div className="fs-prod__p">{b.p}</div>
              <button className={"fs-prod__add" + (i === 0 ? " is-first" : "")} onClick={(e) => { flyToCart(e.currentTarget.closest("article").querySelector("img")); const id = b.img.match(/best\d/)[0]; addToCart({ id: "home/" + id, name: b.t, price: Number(b.p.replace(/\D/g, "")), img: b.img, href: "#product/home/" + id }); }}>
                <ShoppingBag size={14} strokeWidth={2} /> Add to Bag
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* newsletter */}
      <form className="fs-news" onSubmit={subscribe}>
        <Mail size={36} strokeWidth={1.4} className="fs-news__i" />
        <div className="fs-news__t">
          <h3>Get Latest Updates &amp; Offers</h3>
          <p>{sent ? "Thank you! You are subscribed." : "Subscribe and never miss our new arrivals."}</p>
        </div>
        <div className="fs-news__f">
          <input type="email" placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email address" />
          <button type="submit" className="fs-btn fs-btn--red">Subscribe</button>
        </div>
      </form>

      {/* footer */}
    </div>
  );
}
