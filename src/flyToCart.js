import "./flyToCart.css";

/* Sends a copy of the product photo to the cart icon, so the shopper sees it go in. */
export function flyToCart(img) {
  const cart = document.querySelector(".sh-cart");
  if (!img || !cart) return;

  // the navbar scrolls away with the page: show a floating cart while its icon is out of view
  let target = cart;
  if (cart.getBoundingClientRect().bottom < 10) target = floatingCart();

  const land = () => {
    target.animate([{ transform: "scale(1)" }, { transform: "scale(1.45)" }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" });
    const count = target.querySelector("b");
    if (count && target !== cart) count.textContent = cart.querySelector("b").textContent;
  };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return void setTimeout(land, 50);

  const from = img.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const size = Math.min(150, Math.max(70, Math.min(from.width, from.height)));
  const x = from.left + from.width / 2 - size / 2;
  const y = from.top + from.height / 2 - size / 2;
  const dx = to.left + to.width / 2 - size / 2 - x;
  const dy = to.top + to.height / 2 - size / 2 - y;

  const dot = document.createElement("img");
  dot.src = img.currentSrc || img.src;
  dot.alt = "";
  dot.className = "fly";
  Object.assign(dot.style, { left: x + "px", top: y + "px", width: size + "px", height: size + "px" });
  document.body.appendChild(dot);
  const flight = dot.animate([
    { transform: "translate(0, 0) scale(1)", opacity: 1 },
    { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 90}px) scale(.75)`, opacity: 1, offset: 0.45 },
    { transform: `translate(${dx}px, ${dy}px) scale(.15)`, opacity: 0.6 },
  ], { duration: 850, easing: "cubic-bezier(.45, .05, .35, 1)", fill: "forwards" });
  flight.onfinish = () => { dot.remove(); land(); };
}

let hide;
function floatingCart() {
  let a = document.querySelector(".fly-cart");
  if (!a) {
    a = document.createElement("a");
    a.href = "#cart";
    a.className = "fly-cart";
    a.setAttribute("aria-label", "View cart");
    a.innerHTML = document.querySelector(".sh-cart").innerHTML;
    document.body.appendChild(a);
  }
  clearTimeout(hide);
  hide = setTimeout(() => a.remove(), 3200);
  return a;
}
