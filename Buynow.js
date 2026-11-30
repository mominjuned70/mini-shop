(() => {
  document.body.insertAdjacentHTML("beforeend", `
    <dialog id="buy">
      <p class="demo">Demo only: no payment is taken.</p>
      <form id="buy-form">
        <h2>Buy Now</h2>
        <div id="buy-summary"></div>
        <input type="text" id="buy-name" placeholder="Name" required>
        <textarea id="buy-address" rows="3" placeholder="Sample address" required></textarea>
        <input type="text" id="buy-pin" placeholder="Pincode" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required>
        <fieldset>
          <legend>Payment option</legend>
          <label><input type="radio" name="pay" value="Cash on Delivery" checked> Cash on Delivery</label>
          <label><input type="radio" name="pay" value="UPI"> UPI</label>
          <label><input type="radio" name="pay" value="Card"> Card</label>
        </fieldset>
        <button type="submit">Place demo order</button>
      </form>
      <div id="buy-result"></div>
      <button type="button" id="buy-close">Close</button>
    </dialog>`);

  const el = id => document.getElementById(id);
  let selected;
 
  const addButtons = () => {
    document.querySelectorAll("button[data-action='add']").forEach(add => {
      if (add.nextElementSibling?.classList.contains("buy-btn")) return;
      const buy = document.createElement("button");
      buy.type = "button";
      buy.className = "buy-btn";
      buy.dataset.buy = add.dataset.id;
      buy.textContent = "Buy Now";
      add.after(buy);
    });
  };
  addButtons();

  new MutationObserver(addButtons).observe(document.body, { childList: true, subtree: true });

  document.addEventListener("click", event => {
    const button = event.target.closest("button[data-buy]");
    if (!button) return;
    event.stopPropagation();
    selected = findProduct(button.dataset.buy);
    const delivery = selected.price < 500 ? 40 : 0;
    el("buy-summary").innerHTML = `
      <div class="row"><span>${selected.name} x 1</span><span>${money(selected.price)}</span></div>
      <div class="row"><span>Delivery</span><span>${money(delivery)}</span></div>
      <div class="row total"><span>Total</span><span>${money(selected.price + delivery)}</span></div>`;
    el("buy-form").reset();
    el("buy-form").hidden = false;
    el("buy-result").textContent = "";
    el("buy").showModal();
  }, true);

  el("buy-form").addEventListener("submit", event => {
    event.preventDefault();
    const pay = document.querySelector("input[name='pay']:checked").value;
    el("buy-form").hidden = true;
    el("buy-result").textContent =
      `Demo order complete: ${selected.name} (${pay}).`;
  });

  el("buy-close").addEventListener("click", () => el("buy").close());
})();
