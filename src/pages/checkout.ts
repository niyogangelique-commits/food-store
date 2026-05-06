export {};

interface CartItem {
  product: { id: number; name: string; price: number; image: string };
  quantity: number;
}

let cart: CartItem[] = JSON.parse(localStorage.getItem("cart") || "[]");

function getTotal(): number {
  return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

function renderOrderSummary(): void {
  const summaryEl = document.getElementById("order-summary");
  const totalEl = document.getElementById("total");
  if (!summaryEl) return;

  summaryEl.innerHTML = cart.map(item => `
    <div class="summary-item">
      <span>${item.product.image} ${item.product.name} x${item.quantity}</span>
      <span>$${(item.product.price * item.quantity).toFixed(2)}</span>
    </div>
  `).join("");

  if (totalEl) totalEl.textContent = `$${getTotal().toFixed(2)}`;
}

function placeOrder(): void {
  const name = (document.getElementById("full-name") as HTMLInputElement).value;
  const address = (document.getElementById("address") as HTMLInputElement).value;
  const phone = (document.getElementById("phone") as HTMLInputElement).value;
  const payment = (document.getElementById("payment") as HTMLSelectElement).value;

  if (!name || !address || !phone) {
    alert("Please fill in all fields!");
    return;
  }

  const order = {
    id: Date.now(),
    items: cart,
    total: getTotal(),
    date: new Date().toLocaleDateString(),
    name,
    address,
    phone,
    payment,
    status: "confirmed",
  };

  localStorage.setItem("lastOrder", JSON.stringify(order));
  localStorage.removeItem("cart");
  window.location.href = "confirmation.html";
}

document.addEventListener("DOMContentLoaded", () => {
  const user = localStorage.getItem("loggedInUser");
  if (!user) window.location.href = "index.html";
  if (cart.length === 0) window.location.href = "cart.html";

  renderOrderSummary();
  document.getElementById("place-order-btn")?.addEventListener("click", placeOrder);
});