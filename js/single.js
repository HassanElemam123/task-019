const container = document.querySelector(".product-container");

function getProductIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  return id ? Number(id) : null;
}

function renderError(msg) {
  container.innerHTML = `
    <div class="single-card">
      <h2>${msg}</h2>
      <a class="back" href="./index.html">← Back to products</a>
    </div>
  `;
}

function renderProduct(p) {
  const imagesHTML = (p.images || [])
    .map((img) => `<img src="${img}" alt="${p.title}" />`)
    .join("");

  container.innerHTML = `
    <div class="single-card">
      <a class="back" href="./index.html">← Back</a>

      <div class="top">
        <div class="thumb">
          <img src="${p.thumbnail}" alt="${p.title}">
        </div>

        <div class="info">
          <h1 class="title">${p.title}</h1>
          <p class="desc">${p.description}</p>

          <div class="meta">
            <span><b>Brand:</b> ${p.brand}</span>
            <span><b>Category:</b> ${p.category}</span>
            <span><b>Rating:</b> ${p.rating}</span>
            <span><b>Stock:</b> ${p.stock}</span>
          </div>

          <div class="price">
            <span class="new">${p.price}$</span>
            <span class="disc">Discount: ${p.discountPercentage}%</span>
          </div>
        </div>
      </div>

      <h2 class="g-title">Gallery</h2>
      <div class="gallery">
        ${imagesHTML || "<p>No images</p>"}
      </div>
    </div>
  `;
}

async function loadSingleProduct() {
  container.innerHTML = `<p class="loading">Loading...</p>`;

  const id = getProductIdFromURL();
  if (!id) {
    renderError("No product id found in URL");
    return;
  }

  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    if (!res.ok) throw new Error("Product not found");

    const product = await res.json();
    renderProduct(product);
  } catch (e) {
    console.error(e);
    renderError("Failed to load this product");
  }
}

window.addEventListener("DOMContentLoaded", loadSingleProduct);
