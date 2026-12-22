import React, { useState, useLayoutEffect, useRef } from "react";
import { Heart, ShoppingCart, Truck, BadgeCheck, CreditCard, RotateCcw, ArrowRight, Star, ShoppingBag, Mail, X, House, ListFilter, ChevronRight, ChevronLeft, ChevronUp, ChevronDown, LayoutGrid, List, ShieldCheck, Feather, Gem } from "lucide-react";

import { useShop } from "./shop.js";
import { flyToCart } from "./flyToCart.js";
import "./CollectionPage.css";

const SORTS = {
  Popular: null,
  "Price: Low to High": (a, b) => a.p - b.p,
  "Price: High to Low": (a, b) => b.p - a.p,
  "Top Rated": (a, b) => b.r - a.r,
};
const PERKS = [
  { icon: Truck, a: "Fast Delivery", b: "Across India" },
  { icon: BadgeCheck, a: "Genuine", b: "Products" },
  { icon: CreditCard, a: "Secure", b: "Payments" },
  { icon: RotateCcw, a: "Easy", b: "Returns" },
];
const FEATURES = [
  { icon: ShieldCheck, a: "Rain & Sun Protection", b: "All-Weather Umbrellas" },
  { icon: Feather, a: "Lightweight & Durable", b: "Built for Daily Use" },
  { icon: Gem, a: "Stylish & Trendy Designs", b: "For Every Style" },
  { icon: Truck, a: "Fast & Safe Delivery", b: "Across India" },
];
const rupee = (v) => "₹" + v.toLocaleString("en-IN");
const toggle = (list, v) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

function Group({ title, closed, children }) {
  const [open, setOpen] = useState(!closed);
  return (
    <div className="mn-group">
      <button type="button" className="mn-group__h" aria-expanded={open} onClick={() => setOpen(!open)}>
        {title} {open ? <ChevronUp size={15} strokeWidth={2.4} /> : <ChevronDown size={15} strokeWidth={2.4} />}
      </button>
      {open && children}
    </div>
  );
}

export default function CollectionPage({ data }) {
  const MIN = data.min || 500;
  const { slug, name, title, lines, types: TYPES, categories: CATEGORIES, sizeLabel, sizes: SIZES, brands: BRANDS, max: MAX } = data;
  const [phone, setPhone] = useState(() => window.innerWidth <= 1000);
  const PRODUCTS = (phone && data.mobileProducts) || data.products;
  const P = (n) => `/images/${slug}/${n}.png`;
  const { addToCart, query, setQuery } = useShop();
  const page = useRef(null);
  const [wish, setWish] = useState({});
  const [color, setColor] = useState("");
  const [cats, setCats] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [brands, setBrands] = useState([]);
  const [price, setPrice] = useState([MIN, data.max]);
  const [sort, setSort] = useState("Popular");
  const [view, setView] = useState("grid");
  const [drawer, setDrawer] = useState(false);
  const [current, setCurrent] = useState(1);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  // desktop design is 1536px wide, mobile design is 667px wide
  useLayoutEffect(() => {
    const fit = () => {
      setPhone(window.innerWidth <= 1000);
      page.current.style.zoom = document.documentElement.clientWidth / (window.innerWidth > 1000 ? 1536 : 667);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const q = query.trim().toLowerCase();
  const shown = PRODUCTS.filter(
    (x) => (!cats.length || cats.includes(x.cat)) && x.p >= price[0] && x.p <= price[1] && x.t.toLowerCase().includes(q),
  );
  if (SORTS[sort]) shown.sort(SORTS[sort]);
  const filtered = shown.length !== PRODUCTS.length;
  const clear = () => { setCats([]); setSizes([]); setBrands([]); setPrice([MIN, MAX]); setQuery(""); setColor(""); };
  const pct = (v) => ((v - MIN) / (MAX - MIN)) * 100;
  const subscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    // connect to your newsletter API here
    setSent(true); setEmail("");
  };

  const typeCards = (
    <div className="mn-types">
          {TYPES.map((t) => (
            <button key={t.name} className={"mn-type" + (cats.includes(t.cat) ? " on" : "")} onClick={() => setCats(toggle(cats, t.cat))}>
              <img src={P(t.img)} alt="" /><span>{t.name}{t.sub && <><br />{t.sub}</>}</span>
            </button>
          ))}
        </div>
  );

  return (
    <div className={"mn mn--" + slug} ref={page}>
      <section className="mn-hero">
        <div className="mn-hero__img" />
        <nav className="mn-crumbs" aria-label="Breadcrumb">
          <House className="mn-crumbs__home" size={20} strokeWidth={1.8} />
          <a href="#home">Home</a><ChevronRight size={13} strokeWidth={2} /><span>{name}</span>
        </nav>
        {data.headline && (
          <div className="mn-headline">
            <strong>{title.join(" ")}</strong>
            <h2>{data.headline[0]}<br />{data.headline[1]}</h2>
            {data.mobileHeadline && <h2 className="mn-headline__m">{data.mobileHeadline[0]}<br />{data.mobileHeadline[1]}</h2>}
          </div>
        )}
        <h1>{title[0]} <br />{title[1]}</h1>
        <i className="mn-hero__rule" />
        <p className={data.mobileLines ? "mn-d" : ""}>{lines.map((l, i) => <React.Fragment key={l}>{i > 0 && <br className={i > 1 ? "mn-br-m" : ""} />}{l} </React.Fragment>)}</p>
        {data.mobileLines && <p className="mn-m">{data.mobileLines.map((l) => <React.Fragment key={l}>{l}<br /></React.Fragment>)}</p>}
        <button className="mn-hero__btn" onClick={() => document.getElementById("mn-list").scrollIntoView({ behavior: "smooth" })}>
          {data.button} <ArrowRight size={15} />
        </button>
      </section>

      {!data.typesInside && typeCards}

      {data.features && (
        <ul className="mn-features">
          {FEATURES.map((f) => <li key={f.a}><f.icon strokeWidth={1.6} /><span><b>{f.a}</b>{f.b}</span></li>)}
        </ul>
      )}

      <div className="mn-main" id="mn-list">
        <aside className={"mn-filters" + (drawer ? " is-open" : "")}>
          <div className="mn-filters__h">
            <ListFilter size={18} strokeWidth={2.2} /><b>Filters</b>
            <button onClick={clear}>Clear All</button>
            <button className="mn-filters__x" aria-label="Close filters" onClick={() => setDrawer(false)}><X size={22} /></button>
          </div>
          <Group title="Category">
            {CATEGORIES.map(([c, n]) => (
              <label className="mn-check" key={c}><input type="checkbox" checked={cats.includes(c)} onChange={() => setCats(toggle(cats, c))} />{c} ({n})</label>
            ))}
          </Group>
          {SIZES && (
            <Group title={sizeLabel}>
              <div className="mn-sizes">
                {SIZES.map((s) => <button key={s} className={sizes.includes(s) ? "on" : ""} onClick={() => setSizes(toggle(sizes, s))}>{s}</button>)}
              </div>
            </Group>
          )}
          <Group title="Price Range">
            <div className="mn-range">
              <i style={{ left: pct(price[0]) + "%", right: 100 - pct(price[1]) + "%" }} />
              <input type="range" min={MIN} max={MAX} step="100" value={price[0]} aria-label="Minimum price" onChange={(e) => setPrice([Math.min(+e.target.value, price[1]), price[1]])} />
              <input type="range" min={MIN} max={MAX} step="100" value={price[1]} aria-label="Maximum price" onChange={(e) => setPrice([price[0], Math.max(+e.target.value, price[0])])} />
            </div>
            <p className="mn-range__t"><span>{rupee(price[0])}</span><i> – </i><span>{rupee(price[1])}</span></p>
          </Group>
          {data.colors && (
            <Group title="Color">
              <div className="mn-colors">
                {data.colors.map((c) => <button key={c} style={{ background: c }} className={color === c ? "on" : ""} aria-label={"Color " + c} onClick={() => setColor(color === c ? "" : c)} />)}
              </div>
            </Group>
          )}
          {BRANDS.length > 0 && <Group title="Brand">
            {BRANDS.map(([b, n]) => (
              <label className="mn-check mn-check--brand" key={b}><input type="checkbox" checked={brands.includes(b)} onChange={() => setBrands(toggle(brands, b))} />{b} ({n})</label>
            ))}
            <button className="mn-more">+ More Brands</button>
          </Group>}
          {data.moreGroups?.map((g) => <Group key={g} title={g} closed><p className="mn-soon">Options coming soon</p></Group>)}
        </aside>

        <section className="mn-content">
          {data.typesInside && typeCards}
          {data.heading && <h2 className="mn-heading">{data.heading}</h2>}
          <div className="mn-bar">
            <button className="mn-bar__filter" onClick={() => setDrawer(true)}><span><ListFilter size={22} strokeWidth={2} /></span>{data.filterLabel || "Filter"}</button>
            <p className="mn-bar__count">{filtered ? `Showing ${shown.length} Products` : `Showing 1 – 12 of ${data.total || 96} Products`}</p>
            <label className="mn-sort">Sort By :
              <select value={sort} onChange={(e) => setSort(e.target.value)}>{Object.keys(SORTS).map((s) => <option key={s}>{s}</option>)}</select>
            </label>
            <div className="mn-views">
              <button className={view === "grid" ? "on" : ""} aria-label="Grid view" onClick={() => setView("grid")}><LayoutGrid strokeWidth={2} /></button>
              <button className={view === "list" ? "on" : ""} aria-label="List view" onClick={() => setView("list")}><List strokeWidth={2} /></button>
            </div>
          </div>

          <div className={"mn-grid mn-grid--" + view}>
            {shown.map((x) => (
              <article className="mn-card" key={x.img}>
                {x.tag && <span className={"mn-tag" + (x.hot ? " hot" : "")}>{x.tag}</span>}
                <button className={"mn-card__heart" + (wish[x.img] ? " on" : "")} aria-label="Add to wishlist" onClick={() => setWish({ ...wish, [x.img]: !wish[x.img] })}>
                  <Heart strokeWidth={1.8} fill={wish[x.img] ? "currentColor" : "none"} />
                </button>
                <a href={`#product/${slug}/${x.img}`} aria-label={x.t + " details"}><img src={P(x.img)} alt={x.t} /></a>
                <div className="mn-card__b">
                  <h3><a href={`#product/${slug}/${x.img}`}>{x.t}</a></h3>
                  <p className="mn-card__r"><Star fill="#f9b50b" strokeWidth={0} /> {x.r} ({x.n})</p>
                  <p className="mn-card__p">{rupee(x.p)}{x.was && <s>{rupee(x.was)}</s>}</p>
                  <button className="mn-card__add" onClick={(e) => { flyToCart(e.currentTarget.closest("article").querySelector("img")); addToCart({ id: `${slug}/${x.img}`, name: x.t, price: x.p, img: P(x.img), href: `#product/${slug}/${x.img}` }); }}>{data.cartLabel ? <ShoppingCart strokeWidth={2} /> : <ShoppingBag strokeWidth={2} />} {data.cartLabel || "Add to Bag"}</button>
                </div>
              </article>
            ))}
            {!shown.length && <p className="mn-empty">No products match these filters.</p>}
          </div>

          <nav className="mn-pages" aria-label="Pages">
            <button aria-label="Previous page" onClick={() => setCurrent(Math.max(1, current - 1))}><ChevronLeft size={17} /></button>
            {[1, 2, 3, 4, 5, "⋯", data.lastPage || 8].map((n) => (
              <button key={n} className={(n === current ? "on " : "") + (n === 4 || n === 5 ? "wide" : "")} onClick={() => typeof n === "number" && setCurrent(n)}>{n}</button>
            ))}
            <button aria-label="Next page" onClick={() => setCurrent(Math.min(data.lastPage || 8, current + 1))}><ChevronRight size={17} /></button>
          </nav>
        </section>
      </div>

      <ul className="mn-perks">
        {PERKS.map((p) => <li key={p.a}><p.icon strokeWidth={1.5} /><span>{p.a}<br />{p.b}</span></li>)}
      </ul>

      <form className="mn-news" onSubmit={subscribe}>
        <Mail className="mn-news__i" strokeWidth={1.5} />
        <h3>Get Latest Updates &amp; Offers</h3>
        <p>{sent ? "Thank you! You are subscribed." : "Subscribe and never miss our new arrivals."}</p>
        <div>
          <input type="email" placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email address" />
          <button type="submit">Subscribe</button>
        </div>
      </form>

    </div>
  );
}
