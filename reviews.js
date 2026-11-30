if (document.getElementById("review-form")) {
  
  const productId = new URLSearchParams(window.location.search).get("id");
  const key = productId ? "sanjariReviews_" + productId : "sanjariReviews";
  let reviews = [];
  try {
    reviews = JSON.parse(localStorage.getItem(key)) || [];
  } catch (error) {
    reviews = [];
  }

  const showReviews = () => {
    const list = document.getElementById("review-list");
    list.textContent = reviews.length ? "" : "No reviews yet.";
    reviews.forEach(r => {
      const box = document.createElement("div");
      box.className = "review";
      const name = document.createElement("strong");
      name.textContent = r.name;
      const stars = document.createElement("div");
      stars.className = "stars";
      stars.textContent = "★".repeat(r.stars) + "☆".repeat(5 - r.stars);
      const text = document.createElement("p");
      text.textContent = r.text;
      box.append(name, stars, text);
      list.append(box);
    });
  };

  document.getElementById("review-form").addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("review-name").value.trim();
    const text = document.getElementById("review-text").value.trim();
    const stars = Number(document.getElementById("review-stars").value);
    if (!name || !text) return;
    reviews.unshift({ name, stars, text });
    localStorage.setItem(key, JSON.stringify(reviews));
    event.target.reset();
    showReviews();
  });

  showReviews();
}
