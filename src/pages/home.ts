export {};

const menuItems = [
  { id: 1, name: "Jollof Rice", description: "Spicy West African rice dish", price: 8.99, category: "Main", image: "🍛", rating: 4.8 },
  { id: 2, name: "Grilled Chicken", description: "Tender grilled chicken with herbs", price: 12.99, category: "Main", image: "🍗", rating: 4.7 },
  { id: 3, name: "Beef Burger", description: "Juicy beef burger with fresh veggies", price: 10.99, category: "Burger", image: "🍔", rating: 4.6 },
  { id: 4, name: "Veggie Pizza", description: "Fresh vegetables on crispy crust", price: 11.99, category: "Pizza", image: "🍕", rating: 4.5 },
  { id: 5, name: "Mango Smoothie", description: "Fresh mango blended with milk", price: 4.99, category: "Drinks", image: "🥭", rating: 4.9 },
  { id: 6, name: "Fish & Chips", description: "Crispy fried fish with potato chips", price: 13.99, category: "Seafood", image: "🐟", rating: 4.4 },
  { id: 7, name: "Caesar Salad", description: "Fresh romaine with caesar dressing", price: 7.99, category: "Salad", image: "🥗", rating: 4.3 },
  { id: 8, name: "Chocolate Cake", description: "Rich moist chocolate layer cake", price: 5.99, category: "Dessert", image: "🍰", rating: 4.7 },
];

let cart: any[] = JSON.parse(localStorage.getItem("cart") || "[]");

function saveCart(): void {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount(): void {
  const count = cart.reduce((sum: number, item: any) => sum + item.quantity, 0);
  const cartCount = document.getElementById("cart-count");
  if (cartCount) cartCount.textContent = count.toString();
}

function addToCart(product: any): void {
  const existing = cart.find((item: any) => item.product.id === product.id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ product, quantity: 1 });
  }
  saveCart();
  updateCartCount();
  alert(`${product.name} added to cart!`);
}

function renderMenu(items: any[]): void {
  const menuGrid = document.getElementById("menu-grid");
  if (!menuGrid) return;

  menuGrid.innerHTML = items.map((product: any) => `
    <div class="product-card">
      <div class="product-image">${product.image}</div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <span class="category">${product.category}</span>
        <div class="product-footer">
          <span class="price">$${product.price.toFixed(2)}</span>
          <button class="add-btn" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join("");

  document.querySelectorAll(".add-btn").forEach((btn: Element) => {
    btn.addEventListener("click", (e: Event) => {
      const target = e.target as HTMLElement;
      const id = parseInt(target.getAttribute("data-id") || "0");
      const product = menuItems.find(p => p.id === id);
      if (product) addToCart(product);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderMenu(menuItems);
  updateCartCount();

  document.querySelectorAll(".filter-btn").forEach((btn: Element) => {
    btn.addEventListener("click", (e: Event) => {
      const target = e.target as HTMLElement;
      const category = target.getAttribute("data-category") || "All";
      const filtered = category === "All"
        ? menuItems
        : menuItems.filter(p => p.category === category);
      renderMenu(filtered);
    });
  });

  document.getElementById("logout-btn")?.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
  });
});