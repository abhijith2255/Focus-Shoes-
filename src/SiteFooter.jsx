import React from "react";
import { MapPin, Phone, Instagram, Facebook } from "lucide-react";
import { GSTIN, PHONE, PHONE_LINK, ADDRESS, SOCIAL, QUICK, SHOP, YtIcon } from "./Homepage.jsx";
import "./SiteFooter.css";

/* The one footer used on every page. */
export default function SiteFooter() {
  return (
    <footer className="sf" id="contact">
      <div className="sf-main">
        <div className="sf-about">
          <a href="#home" className="sf-brand" aria-label="Focus Shoes home">
            <span className="sf-brand__name">Focus</span>
            <span className="sf-brand__sub">Shoes</span>
          </a>
          <p>Footwear, bags and umbrellas for everyday comfort and every occasion.</p>
          <div className="sf-social">
            <a href={SOCIAL.instagram} aria-label="Instagram"><Instagram size={17} strokeWidth={1.6} /></a>
            <a href={SOCIAL.facebook} aria-label="Facebook"><Facebook size={17} strokeWidth={1.6} /></a>
            <a href={SOCIAL.youtube} aria-label="YouTube"><YtIcon size={19} /></a>
          </div>
        </div>
        <div>
          <h4>Shop By</h4>
          <ul>{SHOP.map((x) => <li key={x}><a href={"#" + x.toLowerCase()}>{x}</a></li>)}</ul>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>{QUICK.map((x) => <li key={x}><a href="#contact">{x}</a></li>)}</ul>
        </div>
        <div className="sf-visit">
          <h4>Visit Our Store</h4>
          <p><MapPin size={17} strokeWidth={1.5} /><span>{ADDRESS[0]}<br />{ADDRESS[1]}<br />{ADDRESS[2]}</span></p>
          <p><Phone size={16} strokeWidth={1.5} /><a href={PHONE_LINK} className="sf-phone">{PHONE}</a></p>
        </div>
      </div>
      <div className="sf-bar">
        <span>© 2026 Focus Shoes. All Rights Reserved.</span>
        <span>GSTIN : {GSTIN}</span>
        <span>Created by <a href="https://highmaxtechstudio.com" target="_blank" rel="noopener noreferrer" className="sf-credit">Highmax Techstudio</a></span>
      </div>
    </footer>
  );
}
