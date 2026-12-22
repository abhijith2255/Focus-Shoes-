import React, { useEffect, useState, useRef } from "react";
import Homepage from "./Homepage.jsx";
import CollectionPage from "./CollectionPage.jsx";
import SiteHeader from "./SiteHeader.jsx";
import SiteFooter from "./SiteFooter.jsx";
import CartPage from "./CartPage.jsx";
import { Shop, useCart } from "./shop.js";
import ProductPage from "./ProductPage.jsx";
import { findProduct } from "./catalog.jsx";
import { MEN, WOMEN, KIDS, BAGS, UMBRELLAS } from "./collections.js";

const PAGES = { "#men": MEN, "#women": WOMEN, "#kids": KIDS, "#bags": BAGS, "#umbrellas": UMBRELLAS };

// "#men", "#women", "#kids", "#bags" and "#umbrellas" open a collection page; every other hash is a section of the homepage
export default function App() {
  const [hash, setHash] = useState(window.location.hash);

  const cart = useCart();
  const [query, setQuery] = useState("");
  const keepQuery = useRef(false);

  useEffect(() => {
    const onChange = () => {
      if (!keepQuery.current) setQuery("");
      keepQuery.current = false;
      setHash(window.location.hash);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const data = PAGES[hash];

  useEffect(() => {
    const el = !data && !hash.startsWith("#product") && hash !== "#cart" && hash && hash !== "#home" && document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash, data]);

  // "#product" is the AeroRun; "#product/<collection>/<id>" is any other product
  const item = hash === "#product" || hash.startsWith("#product/") ? findProduct(hash.slice("#product/".length)) : null;
  const active = data ? data.name : item && item.collection !== "Best Sellers" ? item.collection : hash === "#offers" ? "Offers" : hash === "#cart" ? "" : "Home";

  // collection pages filter as you type; elsewhere, Enter takes you to the results
  const search = () => {
    if (item && item.back !== "#best") {
      keepQuery.current = true;
      window.location.hash = item.back;
    } else if (!data) {
      if (item) {
        keepQuery.current = true;
        window.location.hash = "#best";
      } else document.getElementById("best")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Shop.Provider value={{ ...cart, query, setQuery }}>
      <SiteHeader active={active} onSubmit={search} />
      {hash === "#cart" ? <CartPage /> : item ? <ProductPage key={hash} item={item} /> : data ? <CollectionPage key={data.slug} data={data} /> : <Homepage />}
      <SiteFooter />
    </Shop.Provider>
  );
}
