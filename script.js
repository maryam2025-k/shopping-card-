// ==== Product Catalog ====
const itemsCatalog = [
  {
    pid: 1,
    title: "APPLE Macbook Air",
    cost: 1200,
    img: "apple-laptop-1000x1000.jpg",
  },
  { pid: 2, title: "Asus Zenbook 14 OLED", cost: 1100, img: "images.jpg" },
  {
    pid: 3,
    title: "Asus ExpertBook P5",
    cost: 950,
    img: "ExpertBook P5 Compressed.png",
  },
  {
    pid: 4,
    title: "Microsoft Surface Laptop 13-inch",
    cost: 1300,
    img: "3-16.jpg",
  },
  {
    pid: 5,
    title: "Dell XPS 13",
    cost: 1400,
    img: "qSixb4PUnjszJKjh6zV9Nk.jpg",
  },
  {
    pid: 6,
    title: "Lenovo IdeaPad Slim 7i Aura Edition",
    cost: 1000,
    img: "lenovo_83mc0008us_14_slim_7i_multi_touch_1865195.jpg",
  },
  {
    pid: 7,
    title: "HP EliteBook Ultra G1i",
    cost: 1250,
    img: "4957A7D545F593EE58B316A9FC731F4478C1F690_w_400_hero.png",
  },
  {
    pid: 8,
    title: "Acer Chromebook Plus 514",
    cost: 800,
    img: "51jTnMh0S3L._AC_SX679_.jpg",
  },
];

// Load cart from localStorage or create empty
let shoppingBag = JSON.parse(localStorage.getItem("shoppingBag")) || [];

// ==== Render Products ====
function renderItems(arr = itemsCatalog) {
  const container = document.querySelector("#productList");
  container.innerHTML = "";

  arr.forEach(({ pid, title, cost, img }) => {
    const block = document.createElement("div");
    block.className = "product";
    block.innerHTML = `
      <img src="${img}" alt="${title}">
      <h3>${title}</h3>
      <p>Price: $${cost}</p>
      <button onclick="addProduct(${pid})">Add to Cart</button>
    `;
    container.appendChild(block);
  });
}

// ==== Add Product to Cart ====
function addProduct(productId) {
  const foundItem = itemsCatalog.find((el) => el.pid === productId);
  const exists = shoppingBag.find((el) => el.pid === productId);

  exists ? exists.qty++ : shoppingBag.push({ ...foundItem, qty: 1 });

  notifyAdded();
  refreshCart();
}

// ==== Render Cart & Calculate Total ====
function refreshCart() {
  const cartBox = document.querySelector("#cartItems");
  cartBox.innerHTML = "";

  let total = 0;
  shoppingBag.forEach(({ pid, title, cost, img, qty }) => {
    const subtotal = cost * qty;
    total += subtotal;

    const cartDiv = document.createElement("div");
    cartDiv.classList.add("cart-item");
    cartDiv.innerHTML = `
      <img src="${img}" alt="${title}">
      <h4>${title}</h4>
      <p>Unit Price: $${cost}</p>
      <p>Qty: ${qty}</p>
      <p>Subtotal: $${subtotal}</p>
      <div class="cart-buttons">
        <button onclick="modifyQty(${pid}, 1)">+</button>
        <button onclick="modifyQty(${pid}, -1)">-</button>
        <button onclick="removeProduct(${pid})">Remove</button>
      </div>
    `;
    cartBox.appendChild(cartDiv);
  });

  // Use reduce to calculate total
  const totalCost = shoppingBag.reduce(
    (sum, item) => sum + item.cost * item.qty,
    0
  );
  document.querySelector("#totalPrice").textContent = totalCost;

  localStorage.setItem("shoppingBag", JSON.stringify(shoppingBag));
}

// ==== Modify Item Quantity ====
function modifyQty(pid, change) {
  const product = shoppingBag.find((i) => i.pid === pid);
  if (!product) return;

  product.qty += change;
  if (product.qty <= 0) {
    shoppingBag = shoppingBag.filter((i) => i.pid !== pid);
  }

  refreshCart();
}

// ==== Remove Product Completely ====
function removeProduct(pid) {
  shoppingBag = shoppingBag.filter((i) => i.pid !== pid);
  refreshCart();
}

// ==== Search Bar ====
document.querySelector("#searchBar").addEventListener("input", (e) => {
  const searchTerm = e.target.value.trim().toLowerCase();
  const matches = itemsCatalog.filter((p) =>
    p.title.toLowerCase().includes(searchTerm)
  );
  renderItems(matches);
});

// ==== Success Notification ====
function notifyAdded() {
  const msg = document.getElementById("successMessage");
  msg.classList.remove("hidden");
  setTimeout(() => msg.classList.add("hidden"), 1500);
}

// ==== Initial Load ====
renderItems();
refreshCart();
