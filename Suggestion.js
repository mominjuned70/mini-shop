(() => {
  const box = document.getElementById("suggestions");
  if (!box) return;

  const current = findProduct(new URLSearchParams(window.location.search).get("id"));
  if (!current) return;

  const others = products.filter(p => p.id !== current.id);
  const list = [
    ...others.filter(p => p.category === current.category),
    ...others.filter(p => p.category !== current.category)
  ].slice(0, 4);

  box.innerHTML = list.map(p => `
    <div class="card">
      <a href="product.html?id=${p.id}">
        ${p.photo
          ? `<img src="${p.photo}" alt="${p.name}">`
          : `<div class="image-text">${p.name}</div>`}
        <h3>${p.name}</h3>
      </a>
      <p>${money(p.price)}</p>
      <button data-action="add" data-id="${p.id}">Add to cart</button>
    </div>`).join("");
})();
