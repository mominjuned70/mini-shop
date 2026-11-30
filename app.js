const products = [
  { id: 1, name: "Mutton Masala", price: 120, category: "Masale", photo: "A.Z. Desi Mutton Masala Advertisement.png" },
  { id: 2, name: "Haldi Powder",  price: 60,  category: "Masale", photo: "Sanjari Masala Turmeric Advertisement.png" },
  { id: 3, name: "Mirchi Powder", price: 90,  category: "Masale", photo: "JP मसाला मिर्च पाउडर विज्ञापन.png" },
  { id: 4, name: "Manuke",  price: 110, category: "Masale", photo: "Red Leaf Premium Raisins Advertisement.png" },
  { id: 5, name: "Chikan fry masala ",         price: 450, category: "Dry Fruits", photo: "Golden Chicken Fry Masala Advertisement.png" },
  { id: 6, name: "Sattyam Tea",          price: 480, category: "Dry Fruits", photo: "Satyam Tea Garden Refreshment.png" },
  { id: 7, name: "Truenuts",      price: 150, category: "Tea & Coffee", photo: "TrueNuts Premium Dried Figs Advertisement.png" },
  { id: 8, name: "Tower chili powder",    price: 220, category: "Tea & Coffee", photo: "Vibrant Tower Masale Chili Powder Ad.png" }

];

let cart = {};
try {
  cart = JSON.parse(localStorage.getItem("sanjariCart")) || {};
} catch (error) {
  cart = {};
}

const get = id => document.getElementById(id);
const money = n => n.toLocaleString("en-IN", { style: "currency", currency: "INR" });
const findProduct = id => products.find(p => p.id === Number(id));

function showProducts(list) {
  get("products").innerHTML = list.map(p => `
    <div class="card">
      ${p.photo
        ? `<img src="${p.photo}" alt="${p.name}">`
        : `<div class="image-text">${p.name}</div>`}
      <h3>${p.name}</h3>
      <p>${money(p.price)}</p>
      <button data-action="add" data-id="${p.id}">Add to cart</button>
    </div>`).join("") || "<p>No product found</p>";
}

function addToCart(id) {
  changeQuantity(id, 1);
}

function changeQuantity(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  save();
}

function removeItem(id) {
  delete cart[id];
  save();
}

function totals() {
  const ids = Object.keys(cart);
  const count = ids.reduce((sum, id) => sum + cart[id], 0);
  const subtotal = ids.reduce((sum, id) => sum + findProduct(id).price * cart[id], 0);
  const delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;
  return { count, subtotal, delivery, total: subtotal + delivery };
}

function summaryHTML() {
  const t = totals();
  return `
    <div class="row"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
    <div class="row"><span>Delivery</span><span>${money(t.delivery)}</span></div>
    <div class="row total"><span>Total</span><span>${money(t.total)}</span></div>`;
}

function showCart() {
  const ids = Object.keys(cart);
  if (get("count")) get("count").textContent = totals().count;
  if (!get("cart")) return;   // ye line sabse zaruri hai

  get("summary").innerHTML = summaryHTML();
  get("checkout").disabled = ids.length === 0;

  const rows = ids.map(id => {
    const p = findProduct(id);
    return `
      <tr>
        <td>${p.name}</td>
        <td class="qty">
          <button data-action="minus" data-id="${id}">-</button>
          ${cart[id]}
          <button data-action="plus" data-id="${id}">+</button>
        </td>
        <td>${money(p.price * cart[id])}</td>
        <td><button class="remove" data-action="remove" data-id="${id}">X</button></td>
      </tr>`;
  }).join("");

  get("cart").innerHTML = `<table><tr><th>Item</th><th>Qty</th><th>Total</th><th></th></tr>${rows}</table>`;
}

function save() {
  localStorage.setItem("sanjariCart", JSON.stringify(cart));
  showCart();
}

document.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === "add") addToCart(id);
  if (action === "plus") changeQuantity(id, 1);
  if (action === "minus") changeQuantity(id, -1);
  if (action === "remove") removeItem(id);
});

if (get("products")) {
  const searchBox = document.querySelector(".container2 input[type='search']");
  const searchProducts = () => {
    const text = searchBox.value.trim().toLowerCase();
    showProducts(products.filter(p => (p.name + " " + p.category).toLowerCase().includes(text)));
  };
  searchBox.addEventListener("input", searchProducts);
  document.querySelector(".container2 input[type='submit']").addEventListener("click", searchProducts);
  showProducts(products);
}


if (get("checkout")) {
  get("checkout").addEventListener("click", () => {
    const items = Object.keys(cart).map(id => {
      const p = findProduct(id);
      return `<div class="row"><span>${p.name} x ${cart[id]}</span><span>${money(p.price * cart[id])}</span></div>`;
    }).join("");
    get("order").innerHTML = items + "<hr>" + summaryHTML();
    get("modal").showModal();
  });
  get("close").addEventListener("click", () => get("modal").close());
}

window.addEventListener("pageshow", e => { if (e.persisted) location.reload(); });

showCart();

const banner = document.querySelector(".banner");
if (banner) {
  const scrollEffect = () => {
    const progress = Math.min(window.scrollY / banner.offsetHeight, 1);
    banner.style.transform = `scale(${1 - progress * 0.3})`; 
  };
  window.addEventListener("scroll", scrollEffect, { passive: true });
  scrollEffect();
}

if (get("products")) {
  get("products").addEventListener("click", event => {
    if (event.target.closest("button")) return;
    const card = event.target.closest(".card");
    if (!card) return;
    const id = card.querySelector("button").dataset.id;
    window.location.href = "product.html?id=" + id;
  });
}

if (get("product-page")) {
  const id = new URLSearchParams(window.location.search).get("id");
  const p = findProduct(id);

  get("product-page").innerHTML = p
    ? `${p.photo ? `<img src="${p.photo}" alt="${p.name}">` : ""}
       <h2>${p.name}</h2>
       <p>Category: ${p.category}</p>
       <p><strong>${money(p.price)}</strong></p>
       <button data-action="add" data-id="${p.id}">Add to cart</button>`
    : "<p>Product not found</p>";
}
