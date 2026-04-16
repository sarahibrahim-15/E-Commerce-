// ============================
const DISCOUNT_RATE = 0.20
const DELIVERY_FEE = 15
const PROMO_CODES = {
  "SAVE10": 0.10,
  "WELCOME20": 0.20,
  "SHOP50": 0.50
}
let extraDiscount = 0

//  الكارت
// ============================
function renderCart() {
  const cart = JSON.parse(localStorage.getItem("shopco_cart") || "[]")
  const container = document.getElementById("cartItemsList")
  container.innerHTML = ""

  // لو الكارت فاضي
if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <div class="empty-icon">
          <i data-feather="shopping-cart"></i>
        </div>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <a href="category.html" class="btn-primary">Start Shopping →</a>
      </div>`
    updateSummary(0)
    return
  }
// لو فيه منتجات في الكارت
  cart.forEach(function(item) {
    const el = document.createElement("div")
    el.className = "cart-item"
    el.innerHTML = `
      <div class="cart-item-img">
        <img src="${item.thumbnail}" alt="${item.title}" />
      </div>
      <div class="cart-item-info">
        <h3>${item.title}</h3>
        <div class="cart-item-meta">Size: ${item.size}</div>
        <div class="cart-item-price">$${(item.price * item.qty).toFixed(0)}</div>
        <div class="cart-item-qty">
          <button class="cart-qty-btn" onclick="updateQty('${item.key}', -1)">−</button>
          <span class="cart-qty-num">${item.qty}</span>
          <button class="cart-qty-btn" onclick="updateQty('${item.key}', 1)">+</button>
        </div>
      </div>
      <button class="cart-item-delete" onclick="removeItem('${item.key}')">
  <i data-feather="trash-2"></i>
</button>
    `
    container.appendChild(el)
  })

  // نحسب ال subtotal
  const subtotal = cart.reduce(function(sum, item) {
    return sum + item.price * item.qty
  }, 0)

  updateSummary(subtotal)
}

// نزود أو ننقص الكمية
// ============================
function updateQty(key, delta) {
  const cart = JSON.parse(localStorage.getItem("shopco_cart") || "[]")
  const item = cart.find(function(i) { return i.key === key })
  if (!item) return
  item.qty = Math.max(1, item.qty + delta)
  localStorage.setItem("shopco_cart", JSON.stringify(cart))
  renderCart()
}

// احذف منتج
// ============================
function removeItem(key) {
  const cart = JSON.parse(localStorage.getItem("shopco_cart") || "[]")
  const newCart = cart.filter(function(i) { return i.key !== key })
  localStorage.setItem("shopco_cart", JSON.stringify(newCart))
  renderCart()
}

// مسؤولة عن الحساب 
// ============================
function updateSummary(subtotal) {
  const discount = subtotal * (DISCOUNT_RATE + extraDiscount)
  const total = subtotal - discount + (subtotal > 0 ? DELIVERY_FEE : 0)

  document.getElementById("summarySubtotal").textContent = `$${subtotal.toFixed(0)}`
  document.getElementById("summaryDiscount").textContent = `-$${discount.toFixed(0)}`
  document.getElementById("summaryDelivery").textContent = subtotal > 0 ? `$${DELIVERY_FEE}` : "$0"
  document.getElementById("summaryTotal").textContent = `$${Math.max(0, total).toFixed(0)}`
}


// Promo Code
// ============================
document.getElementById("applyPromo").addEventListener("click", function() {
  const code = document.getElementById("promoInput").value.trim().toUpperCase()
  const msg = document.getElementById("promoMsg")

  if (PROMO_CODES[code]) {
    extraDiscount = PROMO_CODES[code]
    msg.textContent = `✓ Promo applied! Extra ${PROMO_CODES[code] * 100}% off`
    msg.className = "promo-msg success"
    const cart = JSON.parse(localStorage.getItem("shopco_cart") || "[]")
    const subtotal = cart.reduce(function(sum, item) {
      return sum + item.price * item.qty
    }, 0)
    updateSummary(subtotal)
  } else {
    msg.textContent = "✗ Invalid promo code"
    msg.className = "promo-msg error"
    setTimeout(function() { msg.textContent = "" }, 3000)
  }
})

// Checkout
// ============================
document.getElementById("checkoutBtn").addEventListener("click", function() {
  const cart = JSON.parse(localStorage.getItem("shopco_cart") || "[]")
  if (cart.length === 0) {
    alert("Your cart is empty!")
    return
  }
  alert("✓ Order placed! Thank you for shopping with SHOP.CO 🎉")
  localStorage.setItem("shopco_cart", "[]")
  renderCart()
})

// ============================
document.addEventListener("DOMContentLoaded", function() {

  renderCart()
  feather.replace()
  const closeBtn = document.getElementById("closeBtn")
  const banner = document.getElementById("topBanner")
  if (closeBtn && banner) {
    closeBtn.addEventListener("click", function() {
      banner.style.display = "none"
    })
  }
})
