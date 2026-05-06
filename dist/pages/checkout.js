let cart = JSON.parse(localStorage.getItem("cart") || "[]");
function getTotal() {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}
function renderOrderSummary() {
    const summaryEl = document.getElementById("order-summary");
    const totalEl = document.getElementById("total");
    if (!summaryEl)
        return;
    summaryEl.innerHTML = cart.map(item => `
    <div class="summary-item">
      <span>${item.product.image} ${item.product.name} x${item.quantity}</span>
      <span>$${(item.product.price * item.quantity).toFixed(2)}</span>
    </div>
  `).join("");
    if (totalEl)
        totalEl.textContent = `$${getTotal().toFixed(2)}`;
}
function placeOrder() {
    const name = document.getElementById("full-name").value;
    const address = document.getElementById("address").value;
    const phone = document.getElementById("phone").value;
    const payment = document.getElementById("payment").value;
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
    var _a;
    const user = localStorage.getItem("loggedInUser");
    if (!user)
        window.location.href = "index.html";
    if (cart.length === 0)
        window.location.href = "cart.html";
    renderOrderSummary();
    (_a = document.getElementById("place-order-btn")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", placeOrder);
});
export {};
