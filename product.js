// ============================
let currentProduct = null;
let selectedSize = "Medium";
let quantity = 1;

//تحميل المنتج
// ============================
function renderProduct(p) {

  // العنوان
  document.getElementById("productTitle").textContent = p.title.toUpperCase();
  document.getElementById("breadcrumbProduct").textContent = p.title;
  document.title = `${p.title} - SHOP.CO`;

  // ال rating
  document.getElementById("productStars").textContent = "★★★★★";
  document.getElementById("productRating").textContent = `${p.rating}/5`;

  // السعر
  document.getElementById("productPrice").textContent = `$${p.price}`;

  // الوصف
  document.getElementById("productDesc").textContent = p.description;

  // الصور
  const images = p.images?.length ? p.images : [p.thumbnail];
  
  // الصورة الكبيرة
  document.getElementById("mainImage").src = images[0];

  // الصور الصغيرة
  const thumbsContainer = document.getElementById("galleryThumbs");
  thumbsContainer.innerHTML = "";
  //هن loop علي كل صورة من 0 ل 3 يعني اول 3 صور ونعمل لكل واحده ديفاية 
  images.slice(0, 3).forEach(function(img, i) 
  {
    const thumb = document.createElement("div");
    thumb.className = `gallery-thumb ${i === 0 ? "active" : ""}`;//الاولي هي الactive
    thumb.innerHTML = `<img src="${img}" alt="view ${i + 1}" />`;
    thumb.addEventListener("click", function()
     {
      document.getElementById("mainImage").src = img;
      document.querySelectorAll(".gallery-thumb").forEach(function(t)
       {
        t.classList.remove("active")
      })
      thumb.classList.add("active");
    });
    thumbsContainer.appendChild(thumb);
  });

};
// ============================
document.getElementById("qtyPlus").addEventListener("click", function() {
  quantity++;
  document.getElementById("qtyDisplay").textContent = quantity;
});

document.getElementById("qtyMinus").addEventListener("click", function() {
  if (quantity > 1) {
    quantity--;
    document.getElementById("qtyDisplay").textContent = quantity;
  }
});

// الحجم
// ============================
document.querySelectorAll(".product-sizes .size-btn").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.querySelectorAll(".product-sizes .size-btn").forEach(function(b) {
      b.classList.remove("active")
    })
    btn.classList.add("active")
    selectedSize = btn.textContent
  })
})
// Add to Cart
// ============================
document.getElementById("addToCartBtn").addEventListener("click", function() {
  if (!currentProduct) return

  // نجيب الكارت من localStorage
  const cart = JSON.parse(localStorage.getItem("shopco_cart") || "[]")

  // كل منتج له key بيميزه عن غيره حتى لو كان نفس المنتج بس بحجم مختلف
  const key = `${currentProduct.id}-${selectedSize}`
  const existing = cart.find(function(item) { 
    return item.key === key 
  });

  if (existing) 
    {
    // لو موجود نزود الكمية
    existing.qty += quantity
  } 
  else
     {
    // لو مش موجود نضيفه
    cart.push({
      key: key,
      id: currentProduct.id,
      title: currentProduct.title,
      price: currentProduct.price,
      thumbnail: currentProduct.thumbnail,
      size: selectedSize,
      qty: quantity
    });
  };

  // نحفظ الكارت
  localStorage.setItem("shopco_cart", JSON.stringify(cart));

  // فيدباك بعد ما نضيف للكارت
  const btn = document.getElementById("addToCartBtn");
  btn.textContent = "✓ Added!";
  btn.classList.add("added");
  setTimeout(function()
   {
    btn.textContent = "Add to Cart"
    btn.classList.remove("added")
  }, 2000);
});

// ال Tabs
// ============================
document.querySelectorAll(".tab-btn").forEach(function(btn)
 {
  btn.addEventListener("click", function() 
  {
    document.querySelectorAll(".tab-btn").forEach(function(b) 
    {
      b.classList.remove("active");
    });
    btn.classList.add("active");

    const tab = btn.dataset.tab;
    if (tab === "reviews") renderReviewsTab();
    if (tab === "details") renderDetailsTab();
    if (tab === "faq") renderFaqTab();
  });
});

function renderReviewsTab() {
  document.getElementById("tabContent").innerHTML = `
    <div class="reviews-grid">
      <div class="review-card-detail">
        <div class="review-stars">★★★★★</div>
        <div class="reviewer-name">Samantha D. <span class="verified">✔</span></div>
        <p>"I absolutely love this! The design is unique and fabric feels comfortable."</p>
        <div class="review-date">August 14, 2023</div>
      </div>
      <div class="review-card-detail">
        <div class="review-stars">★★★★☆</div>
        <div class="reviewer-name">Alex M. <span class="verified">✔</span></div>
        <p>"Exceeded my expectations! The quality is top-notch."</p>
        <div class="review-date">August 15, 2023</div>
      </div>
      <div class="review-card-detail">
        <div class="review-stars">★★★★★</div>
        <div class="reviewer-name">Ethan R. <span class="verified">✔</span></div>
        <p>"A must-have for anyone who appreciates good design."</p>
        <div class="review-date">August 16, 2023</div>
      </div>
      <div class="review-card-detail">
        <div class="review-stars">★★★★☆</div>
        <div class="reviewer-name">Olivia P. <span class="verified">✔</span></div>
        <p>"Not only looks great but also feels great to wear."</p>
        <div class="review-date">August 17, 2023</div>
      </div>
    </div>
  `
};

function renderDetailsTab() 
{
  if (!currentProduct) 
    return;
  document.getElementById("tabContent").innerHTML = `
    <p style="color:#6b6b6b;line-height:1.8;margin-bottom:16px">
      ${currentProduct.description}
    </p>
    <table style="width:100%;border-collapse:collapse;font-size:14px">
      <tr style="border-bottom:1px solid #f0f0f0">
        <td style="padding:10px 0;color:#6b6b6b;width:160px">Brand</td>
        <td style="padding:10px 0;font-weight:600">${currentProduct.brand || "SHOP.CO"}</td>
      </tr>
      <tr style="border-bottom:1px solid #f0f0f0">
        <td style="padding:10px 0;color:#6b6b6b">Category</td>
        <td style="padding:10px 0;font-weight:600">${currentProduct.category}</td>
      </tr>
      <tr>
        <td style="padding:10px 0;color:#6b6b6b">Rating</td>
        <td style="padding:10px 0;font-weight:600">${currentProduct.rating} / 5</td>
      </tr>
    </table>
  `
};

function renderFaqTab() 
{
  document.getElementById("tabContent").innerHTML = `
    <div style="border-bottom:1px solid #f0f0f0;padding:20px 0">
      <div style="font-weight:700;margin-bottom:8px">What is the return policy?</div>
      <div style="color:#6b6b6b;font-size:14px">We offer a 30-day return policy.</div>
    </div>
    <div style="border-bottom:1px solid #f0f0f0;padding:20px 0">
      <div style="font-weight:700;margin-bottom:8px">How long does delivery take?</div>
      <div style="color:#6b6b6b;font-size:14px">Standard delivery 3-7 business days.</div>
    </div>
    <div style="padding:20px 0">
      <div style="font-weight:700;margin-bottom:8px">Are sizes true to fit?</div>
      <div style="color:#6b6b6b;font-size:14px">Yes, our sizes are standard.</div>
    </div>
  `
};

// Related Products
// ============================
async function loadRelated(category)
 {
  const response = await fetch(
    `https://dummyjson.com/products/category/${category}?limit=4`
  );
  const data = await response.json();
  const container = document.getElementById("relatedProducts");
  container.innerHTML = "";

  data.products.forEach(function(p)
   {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-card-img">
        <img src="${p.thumbnail}" alt="${p.title}" />
      </div>
      <h3>${p.title}</h3>
      <div class="product-stars">★★★★☆ <span>${p.rating}/5</span></div>
      <div class="product-price">$${p.price}</div>
    `
    card.addEventListener("click", function() {
      window.location.href = `product.html?id=${p.id}`
    });
    container.appendChild(card)
  });
};
document.addEventListener("DOMContentLoaded", function() {
  loadProduct();
  renderReviewsTab();
});
async function loadProduct() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "1";

  const response = await fetch(`https://dummyjson.com/products/${id}`);
  const product = await response.json();

  currentProduct = product;
  renderProduct(product);

  loadRelated(product.category);
};