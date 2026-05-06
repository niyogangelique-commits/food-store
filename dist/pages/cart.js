let cart = JSON.parse(localStorage.getItem("cart") || "[]");
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}
function getTotal() {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}
function renderCart() {
    const cartItems = document.getElementById("cart-items");
    const totalEl = document.getElementById("total");
    const emptyMsg = document.getElementById("empty-msg");
    if (!cartItems)
        return;
    if (cart.length === 0) {
        if (emptyMsg)
            emptyMsg.style.display = "block";
        cartItems.innerHTML = "";
        if (totalEl)
            totalEl.textContent = "$0.00";
        return;
    }
    if (emptyMsg)
        emptyMsg.style.display = "none";
    cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <span class="item-image">${item.product.image}</span>
      <div class="item-info">
        <h3>${item.product.name}</h3>
        <p>$${item.product.price.toFixed(2)} each</p>
      </div>
      <div class="item-controls">
        <button class="qty-btn" data-index="${index}" data-action="decrease">-</button>
        <span>${item.quantity}</span>
        <button class="qty-btn" data-index="${index}" data-action="increase">+</button>
      </div>
      <span class="item-total">$${(item.product.price * item.quantity).toFixed(2)}</span>
      <button class="remove-btn" data-index="${index}">Remove</button>
    </div>
  `).join("");
    if (totalEl)
        totalEl.textContent = `$${getTotal().toFixed(2)}`;
    document.querySelectorAll(".qty-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const index = parseInt(e.target.dataset.index || "0");
            const action = e.target.dataset.action;
            if (action === "increase") {
                cart[index].quantity++;
            }
            else {
                cart[index].quantity--;
                if (cart[index].quantity === 0)
                    cart.splice(index, 1);
            }
            saveCart();
            renderCart();
        });
    });
    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const index = parseInt(e.target.dataset.index || "0");
            cart.splice(index, 1);
            saveCart();
            renderCart();
        });
    });
}
document.addEventListener("DOMContentLoaded", () => {
    var _a;
    const user = localStorage.getItem("loggedInUser");
    if (!user)
        window.location.href = "index.html";
    renderCart();
    (_a = document.getElementById("checkout-btn")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Your cart is empty!");
        }
        else {
            window.location.href = "checkout.html";
        }
    });
});
export {};
