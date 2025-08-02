class Product {
    constructor(id, name, price, imageUrl, rating, discount, deliveryDays) {
      this.id = id;
      this.details = {
        name,
        price,
        image: imageUrl,
        rating,
        discount,
        delivery: `${deliveryDays} days`
      };
    }
  }
  
  class Cart {
    constructor() {
      this.items = [];
      this.cartList = document.getElementById("cart-items");
      this.totalDisplay = document.getElementById("total-price");
      this.cartSection = document.getElementById("cart");
    }
  
    addItem(product) {
      const timeAdded = new Date().toLocaleString();
      this.items.push({ ...product, time: timeAdded });
      this.renderCart();
      this.cartSection.classList.remove("hidden");
    }
  
    removeItem(index) {
      this.items.splice(index, 1);
      this.renderCart();
      if (this.items.length === 0) {
        this.cartSection.classList.add("hidden");
      }
    }
  
    renderCart() {
      this.cartList.innerHTML = "";
      let total = 0;
  
      this.items.forEach((item, index) => {
        total += item.details.price;
  
        const li = document.createElement("li");
  
        li.innerHTML = `
          <img src="${item.details.image}" alt="Product">
          <div>
            <strong>${item.details.name}</strong><br>
            ₹${item.details.price} <br>
            <small>Added: ${item.time}</small>
          </div>
        `;
  
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.onclick = () => {
          this.removeItem(index);
        };
  
        li.appendChild(removeBtn);
        this.cartList.appendChild(li);
      });
  
      this.totalDisplay.innerHTML = `<strong>Total:</strong> ₹${total}`;
    }
  }
  
  // Make `cart` globally accessible
  window.cart = new Cart();
  
  const productCatalog = [
    new Product(
      1,
      "Karatcart Platinum Plated Elegant Classic Crystal Adjustable Ring for Women",
      25000,
      "https://m.media-amazon.com/images/I/51jNgl5WPFL._AC_UL640_FMwebp_QL65_.jpg",
      5,
      10,
      2
    ),
    new Product(
      2,
      "Gold Earrings Pure 925 Sterling Silver Grethe Green Heart Solitaire Finger Ring |",
      12000,
      "https://m.media-amazon.com/images/I/7152HpxyXfL._AC_UL640_FMwebp_QL65_.jpg",
      4,
      15,
      3
    ),
    new Product(
      3,
      "Silver Bracelet 925 Silver Jewellery | Gifts for Women & Girls | Wedding",
      5000,
      "https://m.media-amazon.com/images/I/71Vjnob0hXL._AC_UL640_FMwebp_QL65_.jpg",
      4,
      20,
      3
    ),
    new Product(
      4,
      "Platinum Ring Pure 925 Sterling Silver Grethe Green Heart Solitaire Finger Ring |",
      18000,
      "https://m.media-amazon.com/images/I/613RAgmCOVL._AC_UL640_FMwebp_QL65_.jpg",
      5,
      8,
      2
    ),
    new Product(
      5,
      "Sapphire Pendant Royal Blue Sapphire Necklace September Birthstone Elegance",
      22000,
      "https://m.media-amazon.com/images/I/6114wnaLnaL._AC_UL640_FMwebp_QL65_.jpg",
      4,
      25,
      4
    ),
    new Product(
      5,
      "925 Silver Bhumi Rose Gold Rani Ebony Pendant with Link",
      7000,
      "https://m.media-amazon.com/images/I/61FlTsmq7CL._AC_UL640_FMwebp_QL65_.jpg",
      3,
      59,
      6
    ),
    new Product(
      5,
      "Shining Diva Fashion Italian Designer Platinum Plated Crystal Butterfly",
      43000,
      "https://m.media-amazon.com/images/I/51HTyfRbS9L._AC_UL640_FMwebp_QL65_.jpg",
      5,
      39,
      3
    ),
    new Product(
      5,
      "Fashion Frill Silver Couple Ring For Women Men Closed Hand Stainless",
      38000,
      "https://m.media-amazon.com/images/I/718LSxYYqxL._AC_UL640_FMwebp_QL65_.jpg",
      3,
      67,
      2
    ),
    new Product(
      5,
      "Clara 925 Sterling Silver Heart Stone Ring with Adjustable Band |",
      99900,
      "https://m.media-amazon.com/images/I/712In9lJGoL._SY695_.jpg",
      4,
      31,
      6
    ),
    new Product(
      5,
      "Fashion Frill Women's Jewellery Butterfly Ring - Stainless Steel Silver AD",
      69000,
      "https://m.media-amazon.com/images/I/71EdoSBnIIL._AC_UL640_FMwebp_QL65_.jpg",
      5,
      45,
      4
    ),
    new Product(
      5,
      "VAMA Pressing Type Gold Nose ring without Hole Non piercing Clip",
      71000,
      "https://m.media-amazon.com/images/I/61UYX4UW6gL._AC_UL640_FMwebp_QL65_.jpg",
      3,
      75,
      3
    ),
    new Product(
      5,
      "RUVEE Nose & Ear Clip Titanium Plated Pin Non Pierced Just Press for Women & Girls Septum",
      40000,
      "https://images-eu.ssl-images-amazon.com/images/I/51zNQFc6JqL._AC_UL330_SR330,330_.jpg",
      2,
      90,
      5
    )
  ];
  
  function displayProducts(products) {
    const container = document.getElementById("product-list");
    container.innerHTML = "";
  
    products.forEach(product => {
      const card = document.createElement("div");
      card.className = "product-card";
  
      const stars = "⭐".repeat(product.details.rating);
  
      card.innerHTML = `
        <img src="${product.details.image}" alt="${product.details.name}">
        <h3>${product.details.name}</h3>
        <p class="rating">${stars}</p>
        <p><strong>₹${product.details.price}</strong> <span style="color:green">(${product.details.discount}% OFF)</span></p>
        <p>🚚 Delivery in ${product.details.delivery}</p>
      `;
  
      const btn = document.createElement("button");
      btn.textContent = "Add to Cart";
      btn.onclick = () => {
        cart.addItem(product);
      };
  
      card.appendChild(btn);
      container.appendChild(card);
    });
  }
  
  displayProducts(productCatalog);
  // Theme Toggle Logic
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Load saved theme on page load
if (localStorage.getItem("theme") === "neon") {
  body.classList.add("neon-theme");
  themeToggle.checked = true;
}

themeToggle.addEventListener("change", function () {
  if (this.checked) {
    body.classList.add("neon-theme");
    localStorage.setItem("theme", "neon");
  } else {
    body.classList.remove("neon-theme");
    localStorage.setItem("theme", "default");
  }
});
