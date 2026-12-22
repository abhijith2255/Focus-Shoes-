import React, { useState, useLayoutEffect, useRef } from "react";
import {
  Heart, ShoppingCart, X, House, ChevronRight, Star, Ruler, Minus, Plus, Zap, Maximize, Check, ArrowRight, FileText, AlignLeft, MessagesSquare,
} from "lucide-react";
import { useShop } from "./shop.js";
import { flyToCart } from "./flyToCart.js";
import { rupee } from "./catalog.jsx";
import "./ProductPage.css";

const TABS = [
  ["details", "Product Details", "Details", FileText], ["specs", "Specifications", "Specs", AlignLeft],
  ["reviews", "Reviews", "Reviews", Star], ["qa", "Q&A", "Q&A", MessagesSquare],
];
export default function ProductPage({ item }) {
  const { views: VIEWS, colors: COLORS, sizes: SIZES, features: FEATURES, points: POINTS, related: RELATED } = item;
  const page = useRef(null);
  const [view, setView] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [color, setColor] = useState(0);
  const [size, setSize] = useState(SIZES ? SIZES[Math.floor(SIZES.length / 3)] : null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useShop();
  const [wish, setWish] = useState({});
  const [tab, setTab] = useState("details");
  const [note, setNote] = useState("");

  // desktop design is 1132px wide, mobile design is 360px wide
  useLayoutEffect(() => {
    const fit = () => {
      page.current.style.zoom = document.documentElement.clientWidth / (window.innerWidth > 1000 ? 1132 : 360);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const add = () => {
    flyToCart(document.querySelector(".pd-photo > img"));
    addToCart({
    id: window.location.hash.slice("#product/".length) || "aerorun",
    name: item.fullName,
    price: item.price,
    img: VIEWS[0].thumb,
    href: window.location.hash,
    size: SIZES ? size : undefined,
    color: COLORS ? COLORS[color][1] : undefined,
  }, qty);
  };
  const heart = (key) => (
    <button className={"pd-heart" + (key === "main" ? " pd-heart--main" : "") + (wish[key] ? " on" : "")} aria-label="Add to wishlist" onClick={() => setWish({ ...wish, [key]: !wish[key] })}>
      <Heart strokeWidth={1.9} fill={wish[key] ? "currentColor" : "none"} />
    </button>
  );
  const openTab = (id) => {
    setTab(id);
    if (window.innerWidth <= 1000) document.getElementById("pd-info").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={"pd" + (COLORS ? "" : " pd--nocolor") + (SIZES ? "" : " pd--nosize") + (item.design ? "" : " pd--generic")} ref={page}>
      <nav className="pd-crumbs" aria-label="Breadcrumb">
        <House size={19} strokeWidth={1.8} />
        <a href="#home">Home</a><ChevronRight />
        <a href={item.back}>{item.collection}</a><ChevronRight />
        <a href={item.back} className="pd-crumbs__sub">{item.category}</a>
        <ChevronRight className="pd-crumbs__last" /><b className="pd-crumbs__last">{item.fullName}</b>
      </nav>

      <div className="pd-hero">
        <div className="pd-thumbs">
          {VIEWS.map((v, i) => (
            <button key={v.thumb} className={view === i ? "on" : ""} aria-label={"View " + (i + 1)} onClick={() => setView(i)}><img src={v.thumb} alt="" /></button>
          ))}
        </div>

        <div className="pd-photo">
          <img className={view || !item.design ? "is-small" : ""} src={VIEWS[view].full} alt={item.fullName} />
          {heart("main")}
          <button className="pd-full" aria-label="View full screen" onClick={() => setZoomed(true)}><Maximize strokeWidth={2.2} /></button>
          <div className="pd-dots">{VIEWS.length > 1 && VIEWS.map((v, i) => <button key={v.thumb} className={view === i ? "on" : ""} aria-label={"View " + (i + 1)} onClick={() => setView(i)} />)}</div>
        </div>

        <div className="pd-info">
          {item.tag && <span className="pd-badge">{item.tag}</span>}
          <h1 className={item.name.length > 26 ? "is-longer" : item.name.length > 20 ? "is-long" : ""}>{item.name}</h1>
          <p className="pd-sub">{item.sub}</p>
          <p className="pd-rate"><Star fill="#f9b50b" strokeWidth={0} /> {item.rating} ({item.reviews} Reviews){item.sold && <><i />{item.sold} Sold</>}</p>
          <p className="pd-price"><b>{rupee(item.price)}</b>{item.was && <><s>{rupee(item.was)}</s><em>{Math.round((1 - item.price / item.was) * 100)}% OFF</em></>}</p>
          <p className="pd-tax">Inclusive of all taxes</p>
          <p className="pd-desc">{item.desc}</p>
          {COLORS && (
            <>
              <p className="pd-label pd-label--color">Color: <span>{COLORS[color][1]}</span></p>
              <div className="pd-colors">
                {COLORS.map(([img, name], i) => <button key={img} className={color === i ? "on" : ""} aria-label={name} onClick={() => setColor(i)}><img src={img} alt="" /></button>)}
              </div>
            </>
          )}
          {SIZES && (
            <>
          <p className="pd-label pd-label--size">{item.sizeLabel}:</p>
          <button className="pd-guide" onClick={() => setNote("Size guide is coming soon.")}><Ruler strokeWidth={1.8} /> Size Guide</button>
          <div className="pd-sizes">{SIZES.map((s) => <button key={s} className={size === s ? "on" : ""} onClick={() => setSize(s)}>{s}</button>)}</div>
            </>
          )}
          <p className="pd-label pd-label--qty">Quantity:</p>
          <div className="pd-qty">
            <button aria-label="Less" onClick={() => setQty(Math.max(1, qty - 1))}><Minus /></button>
            <span>{qty}</span>
            <button aria-label="More" onClick={() => setQty(qty + 1)}><Plus /></button>
          </div>
          <button className="pd-add" onClick={() => { add(); setNote("Added to your cart."); }}><ShoppingCart strokeWidth={2} /> Add to Cart</button>
          <button className="pd-buy" onClick={() => { add(); window.location.hash = "#cart"; }}><Zap strokeWidth={2} /> Buy Now</button>
          <p className="pd-note" role="status">{note}</p>
        </div>

        <ul className="pd-features">
          {FEATURES.map(([Icon, a, b]) => <li key={a}><Icon strokeWidth={1.6} /><span>{a}<br />{b}</span></li>)}
        </ul>
      </div>

      <div className="pd-lower">
        <section id="pd-info">
          <div className="pd-tabs">
            {TABS.map(([id, label]) => <button key={id} className={tab === id ? "on" : ""} onClick={() => setTab(id)}>{label}</button>)}
          </div>
          <div className="pd-panel">
            {tab === "details" && (
              <>
                <p>{item.about}</p>
                <ul>{POINTS.map((t) => <li key={t}><Check size={15} strokeWidth={2.4} />{t}</li>)}</ul>
                <img src={item.detail} alt={item.fullName + " detail"} />
              </>
            )}
            {tab === "specs" && <ul>{item.specs.map((t) => <li key={t}><Check size={15} strokeWidth={2.4} />{t}</li>)}</ul>}
            {tab === "reviews" && <p>Rated {item.rating} from {item.reviews} reviews. Written reviews are coming soon.</p>}
            {tab === "qa" && <p>No questions to show yet.</p>}
          </div>
        </section>

        <section className="pd-related">
          <div className="pd-related__h"><h2>You May Also Like</h2><a href={item.back}>View All <ArrowRight size={15} /></a></div>
          <div className="pd-related__list">
            {RELATED.map((x) => (
              <article key={x.href}>
                {x.tag && <span className="pd-badge">{x.tag}</span>}
                {heart(x.href)}
                <a href={x.href}>
                  <img src={x.img} alt={x.a + " " + x.b} />
                  <h3>{x.a}<br />{x.b}</h3>
                </a>
                <p className="pd-r"><Star fill="#f9b50b" strokeWidth={0} /> {x.r} ({x.n})</p>
                <p className="pd-p">{rupee(x.p)}{x.was && <s>{rupee(x.was)}</s>}</p>
                <button className="pd-r-add" onClick={(e) => { flyToCart(e.currentTarget.closest("article").querySelector("img")); addToCart({ id: x.href.slice("#product/".length), name: x.a + " " + x.b, price: x.p, img: x.img, href: x.href }); }}><ShoppingCart strokeWidth={2} /> Add to Cart</button>
              </article>
            ))}
          </div>
        </section>
      </div>

      <nav className="pd-bar" aria-label="Product sections">
        {TABS.map(([id, , short, Icon]) => <button key={id} className={tab === id ? "on" : ""} onClick={() => openTab(id)}><Icon strokeWidth={1.8} />{short}</button>)}
      </nav>

      {zoomed && (
        <div className="pd-zoom" onClick={() => setZoomed(false)}>
          <img src={VIEWS[view].full} alt="" />
          <button aria-label="Close"><X size={28} /></button>
        </div>
      )}
    </div>
  );
}
