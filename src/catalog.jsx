// Builds the details-page content for any product in the site.
// Only the Focus AeroRun has its own design (extra views, colours and features).
import { Feather, Wind, Layers, PersonStanding, Shield, ShieldCheck, Truck, RotateCw, Headset } from "lucide-react";
import { MEN, WOMEN, KIDS, BAGS, UMBRELLAS } from "./collections.js";
import { BEST } from "./Homepage.jsx";

export const rupee = (v) => "₹" + v.toLocaleString("en-IN");

const P = (n) => `/images/product/${n}.png`;
const COLLECTIONS = { men: MEN, women: WOMEN, kids: KIDS, bags: BAGS, umbrellas: UMBRELLAS };
const HOME_SIZES = { best1: [6, 7, 8, 9, 10, 11], best2: [6, 7, 8, 9, 10, 11], best3: [4, 5, 6, 7, 8, 9] };

const AERO_RELATED = [
  { id: "r1", a: "Focus Sprint", b: "Running Shoes", r: 4.7, n: 1320, p: 2799, was: 3499, tag: "20% OFF" },
  { id: "r2", a: "Focus Court", b: "Lifestyle Sneakers", r: 4.7, n: 986, p: 2299 },
  { id: "r3", a: "Focus Active", b: "Walking Shoes", r: 4.6, n: 742, p: 2199 },
];

const AERO = {
  design: true,
  name: "Focus AeroRun",
  sub: "Men's Running Shoes",
  fullName: "Focus AeroRun Men's Running Shoes",
  collection: "Men",
  category: "Sports Shoes",
  back: "#men",
  tag: "Bestseller",
  rating: 4.8,
  reviews: "2,364",
  sold: "6,900+",
  price: 2499,
  was: 3499,
  desc: <>Lightweight, breathable and ultra-comfortable running<br />shoes designed for daily workouts, jogging and all-day wear.</>,
  about: "The Focus AeroRun is built for comfort, performance and style. With a breathable mesh upper, cushioned EVA midsole and durable outsole, it delivers a lightweight and stable running experience for your everyday fitness routine.",
  points: ["Breathable mesh for superior ventilation", "Cushioned EVA midsole for all-day comfort", "Durable, high-grip outsole", "Ideal for running, walking and daily use"],
  specs: ["Lightweight & Comfortable", "Breathable Mesh Upper", "Cushioned EVA Sole", "Better Grip & Stability", "Durable & Long Lasting"],
  views: [["t1", "main"], ["t2", "t2"], ["t3", "t3"], ["t4", "t4"]].map(([t, f]) => ({ thumb: P(t), full: P(f) })),
  detail: P("detail"),
  colors: [["s1", "Navy Blue"], ["s2", "Grey"], ["s3", "Black"], ["s4", "White"]].map(([i, n]) => [P(i), n]),
  sizes: [6, 7, 8, 9, 10, 11],
  sizeLabel: "Size",
  features: [
    [Feather, "Lightweight", "& Comfortable"], [Wind, "Breathable", "Mesh Upper"], [Layers, "Cushioned", "EVA Sole"],
    [PersonStanding, "Better Grip", "& Stability"], [Shield, "Durable", "& Long Lasting"],
  ],
  related: AERO_RELATED.map((x) => ({ ...x, n: x.n.toLocaleString("en-IN"), img: P(x.id), href: "#product/aerorun/" + x.id })),
};

// store promises, shown for products that have no feature list of their own
const STORE = [[ShieldCheck, "Genuine", "Products"], [Truck, "Free Delivery", "Above ₹999"], [RotateCw, "Easy Returns", "(7 Days)"], [Headset, "24/7 Customer", "Support"]];

const card = (slug, x, img) => {
  const words = x.t.split(" ");
  const cut = Math.ceil(words.length / 2);
  return { a: words.slice(0, cut).join(" "), b: words.slice(cut).join(" "), r: x.r, n: x.n, p: x.p, was: x.was, tag: x.tag, img, href: `#product/${slug}/${x.img}` };
};

function build(x, { slug, image, list, collection, category, back, sizes, sizeLabel }) {
  const src = image(x);
  const i = list.indexOf(x);
  const others = [1, 2, 3].map((n) => list[(i + n) % list.length]).filter((o) => o !== x);
  return {
    name: x.t,
    sub: category,
    fullName: x.t,
    collection,
    category,
    back,
    tag: x.tag,
    rating: x.r,
    reviews: Number(x.n).toLocaleString("en-IN"),
    price: x.p,
    was: x.was,
    desc: `${x.t} from the Focus Shoes ${collection} collection.`,
    about: `${x.t} from the Focus Shoes ${collection} collection. Visit our store in Aluva or call us for more details about this product.`,
    points: ["Genuine product, assured quality", "Free delivery above ₹999", "Easy returns within 7 days"],
    specs: [`Collection: ${collection}`, `Category: ${category}`, ...(sizes ? [`${sizeLabel}: ${sizes.join(", ")}`] : [])],
    // the product photo, then 3 more from /public/images/views/<collection>-<id>-2.jpg, -3.jpg, -4.jpg
    views: [src, ...[2, 3, 4].map((n) => `/images/views/${slug}-${x.img}-${n}.jpg`)].map((v) => ({ thumb: v, full: v })),
    detail: src,
    sizes,
    sizeLabel,
    features: STORE,
    related: others.map((o) => card(slug, o, image(o))),
  };
}

// path is the part after "#product/", for example "men/p3"
export function findProduct(path) {
  const [slug, id] = path.split("/");
  if (!slug || slug === "aerorun" && !id) return AERO;

  if (slug === "aerorun") {
    const list = AERO_RELATED.map((r) => ({ ...r, img: r.id, t: `${r.a} ${r.b}` }));
    const x = list.find((r) => r.img === id);
    return x && build(x, { slug, image: (o) => P(o.img), list, collection: "Men", category: "Sports Shoes", back: "#men", sizes: AERO.sizes, sizeLabel: "Size" });
  }

  if (slug === "home") {
    const list = BEST.map((b) => ({ img: b.img.match(/best\d/)[0], t: b.t, r: Number(b.r), n: Number(b.n), p: Number(b.p.replace(/\D/g, "")) }));
    const x = list.find((r) => r.img === id);
    return x && build(x, { slug, image: (o) => `/images/${o.img}.jpg`, list, collection: "Best Sellers", category: "Best Sellers", back: "#best", sizes: HOME_SIZES[id], sizeLabel: "Size" });
  }

  const data = COLLECTIONS[slug];
  if (!data) return null;
  const list = [data.products, data.mobileProducts].find((l) => l?.some((p) => p.img === id));
  const x = list?.find((p) => p.img === id);
  return x && build(x, { slug, image: (o) => `/images/${slug}/${o.img}.png`, list, collection: data.name, category: x.cat, back: "#" + slug, sizes: data.sizes, sizeLabel: data.sizeLabel || "Size" });
}
