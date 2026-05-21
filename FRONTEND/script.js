let cart = [];

const API_URL = "https://YOUR_BACKEND_URL";

async function loadProducts() {
  try {
    const res = await fetch(API_URL + "/products");
    const data = await res.json();

    const container = document.getElementById("products");
    container.innerHTML = "";

    data.products.forEach(p => {
      container.innerHTML += `
        <div class="product">
          <h3>${p.title}</h3>
          <p>السعر: ${p.price}</p>
          <button onclick="addToCart(${p.id})">إضافة للسلة</button>
        </div>
      `;
    });

  } catch (err) {
    console.log("Error loading products", err);
  }
}

function addToCart(id) {
  cart.push(id);
  alert("تمت الإضافة للسلة 🛒");
}

async function checkout() {
  if (cart.length === 0) return alert("السلة فارغة");

  for (let id of cart) {
    await fetch(API_URL + "/buy", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ productId: id, quantity: 1 })
    });
  }

  alert("تم الشراء 🎉");
  cart = [];
}

loadProducts();