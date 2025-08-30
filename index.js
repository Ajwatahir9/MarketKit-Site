const cartCount = document.getElementById("cart-count");
const cartBtn = document.querySelector(".cart");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.querySelector(".close-btn");
const cartItemsList = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const searchBar = document.getElementById("search");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = Number(localStorage.getItem("total")) || 0;

function updateCartUI() {
  cartItemsList.innerHTML = "";

  if (cart.length === 0) {
    cartItemsList.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cart.forEach((item, index) => {
      const div = document.createElement("div");
      div.innerHTML = `
        ${item.name} - $${item.price.toFixed(2)}
        <button class="remove-btn" data-index="${index}">X</button>
      `;
      cartItemsList.appendChild(div);
    });
  }

  totalPrice.textContent = total.toFixed(2);
  cartCount.textContent = cart.length;

  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("total", total);

  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const idx = e.target.getAttribute("data-index");
      total -= cart[idx].price;
      cart.splice(idx, 1);
      updateCartUI();
    });
  });
}

document.querySelectorAll(".buy-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.parentElement;
    const name = item.querySelector("h4").innerText;
    const price = Number(
      item.querySelector(".price").innerText.replace("$", "")
    );

    cart.push({ name, price });
    total += price;

    alert(`${name} added to cart!`);
    updateCartUI();
  });
});

cartBtn.addEventListener("click", () => {
  cartModal.style.display = "flex";
});

closeCart.addEventListener("click", () => {
  cartModal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === cartModal) {
    cartModal.style.display = "none";
  }
});

document.querySelectorAll(".carousel-container").forEach((container) => {
  const items = container.querySelector(".items");
  const prevBtn = container.querySelector(".prev");
  const nextBtn = container.querySelector(".next");
  const allItems = container.querySelectorAll(".item");

  let position = 0;
  const itemWidth = allItems[0].offsetWidth + 16;
  const totalItems = allItems.length;
  const visibleItems = 4;
  const maxPosition = -(itemWidth * (totalItems - visibleItems));

  nextBtn.addEventListener("click", () => {
    if (position > maxPosition) {
      position -= itemWidth;
      items.style.transform = `translateX(${position}px)`;
    }
    toggleButtons();
  });

  prevBtn.addEventListener("click", () => {
    if (position < 0) {
      position += itemWidth;
      items.style.transform = `translateX(${position}px)`;
    }
    toggleButtons();
  });

  function toggleButtons() {
    prevBtn.disabled = position >= 0;
    nextBtn.disabled = position <= maxPosition;
  }

  toggleButtons();

  const searchBar = document.getElementById("search");
  searchBar.addEventListener("input", function () {
    const query = this.value.toLowerCase();
    const allItems = document.querySelectorAll(".item");

    allItems.forEach((item) => {
      const text = item.textContent.toLowerCase();
      if (text.includes(query)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

updateCartUI();
