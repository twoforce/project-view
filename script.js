const phone = "+7 999 111-11-11";

const products = [
  {
    title: "Кухонный гарнитур №1",
    images: ["product-1-1.jpg", "product-1-2.jpg", "product-1-3.jpg"]
  },
  {
    title: "Кухонный гарнитур №2",
    images: ["product-2-1.jpg", "product-2-2.jpg", "product-2-3.jpg"]
  },
  {
    title: "Кухонный гарнитур №3",
    images: ["product-3-1.jpg", "product-3-2.jpg", "product-3-3.jpg"]
  },
  {
    title: "Кухонный гарнитур №4",
    images: ["product-4-1.jpg", "product-4-2.jpg", "product-4-3.jpg"]
  },
  {
    title: "Кухонный гарнитур №5",
    images: ["product-5-1.jpg", "product-5-2.jpg", "product-5-3.jpg", "product-5-4.jpg"]
  },
  {
    title: "Гостиная",
    images: ["product-6-1.jpg", "product-6-2.jpg", "product-6-3.jpg"]
  }
];

const slideState = {};

document.addEventListener("DOMContentLoaded", renderCatalog);

function renderCatalog() {
  const catalog = document.getElementById("catalog");
  catalog.innerHTML = products.map((product, index) => {
    slideState[index] = 0;
    return `
      <article class="item fade-in" data-title="${product.title.toLowerCase()}">
        <div class="photo-slider">
          <img id="productImage-${index}" src="images/${product.images[0]}" alt="${product.title}">
          ${product.images.length > 1 ? `
            <button class="slider-btn slider-prev" onclick="changePhoto(${index}, -1)" aria-label="Предыдущее фото">‹</button>
            <button class="slider-btn slider-next" onclick="changePhoto(${index}, 1)" aria-label="Следующее фото">›</button>
          ` : ""}
        </div>
        <div class="photo-counter" id="photoCounter-${index}">1 / ${product.images.length}</div>
        <h3>${product.title}</h3>
        <p class="description">Несколько фото товара доступны прямо в карточке.</p>
        <button class="order-btn" onclick="makeOrder('${product.title}')">Заказать</button>
      </article>
    `;
  }).join("");
}

function changePhoto(productIndex, direction) {
  const product = products[productIndex];
  const total = product.images.length;
  slideState[productIndex] = (slideState[productIndex] + direction + total) % total;

  document.getElementById(`productImage-${productIndex}`).src = `images/${product.images[slideState[productIndex]]}`;
  document.getElementById(`photoCounter-${productIndex}`).innerText = `${slideState[productIndex] + 1} / ${total}`;
}

function searchCatalog() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  document.querySelectorAll(".item").forEach(item => {
    item.style.display = item.dataset.title.includes(query) ? "flex" : "none";
  });
}

function makeOrder(name) {
  document.getElementById("catalog").classList.add("catalog-back");
  document.getElementById("orderOverlay").style.display = "flex";
  document.getElementById("modalOrderName").innerText = "Товар: " + name;
  document.getElementById("orderPhone").innerText = phone;
  document.getElementById("callBtn").href = `tel:${phone.replace(/\D/g, "")}`;

  const text = encodeURIComponent(`Здравствуйте! Хочу заказать «${name}».`);
  document.getElementById("modalTgLink").href = `https://t.me/share/url?text=${text}`;
  document.getElementById("modalWaLink").href = `https://wa.me/?text=${text}`;
}

function closeOrderModal() {
  document.getElementById("orderOverlay").style.display = "none";
  document.getElementById("catalog").classList.remove("catalog-back");
}
