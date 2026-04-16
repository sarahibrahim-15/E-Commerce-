const PRODUCTS_PER_PAGE = 9;
let currentPage = 1;
let allProducts = [];
let filteredProducts = [];

// ============================
async function loadProducts() {

  const categories = [
    "mens-shirts",
    "womens-dresses",
    "tops",
    "womens-jewellery",
    "mens-shoes",
    "fragrances",
    "womens-shoes",
    "womens-bags",
    "sunglasses"
  ];

  for (let i = 0; i < categories.length; i++) {
    const response = await fetch(
      `https://dummyjson.com/products/category/${categories[i]}?limit=20`
    );
    const data = await response.json();
    allProducts = allProducts.concat(data.products);
  };


  filteredProducts = [...allProducts];

  renderPage(1);
  renderPagination();
  updateProductCount();
};


// ==============view products==============
function renderPage(page) {
  const start = (page - 1) * PRODUCTS_PER_PAGE
  const end = start + PRODUCTS_PER_PAGE
  const pageProducts = filteredProducts.slice(start, end)

  const container = document.getElementById("categoryProducts")
  container.innerHTML = ""

  pageProducts.forEach(function(product) {
  container.innerHTML += `
    <div class="product-card" onclick="window.location.href='product.html?id=${product.id}'">
      <div class="product-card-img">
        <img src="${product.thumbnail}" alt="${product.title}" />
      </div>
      <h3>${product.title}</h3>
      <div class="product-stars">
        ★★★★☆ <span>${product.rating}/5</span>
      </div>
      <div class="product-price">
        $${product.price}
      </div>
    </div>
  `
})
 

  currentPage = page
  window.scrollTo({ top: 0, behavior: "smooth" })
}
// ============================
//  Pagination
// ============================
function renderPagination() {
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE)
  const pagination = document.getElementById("pagination")
  pagination.innerHTML = ""

  // زرار Previous
  const prev = document.createElement("button")
  prev.className = "page-btn prev-next"
  prev.textContent = "← Previous"
  prev.disabled = currentPage === 1
  prev.onclick = function() { 
    renderPage(currentPage - 1)
    renderPagination()
    updateProductCount()
  }
  pagination.appendChild(prev)

  // أرقام الصفحات
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button")
    btn.className = `page-btn ${i === currentPage ? "active" : ""}`
    btn.textContent = i
    btn.onclick = function() {
      renderPage(i)
      renderPagination()
      updateProductCount()
    }
    pagination.appendChild(btn)
  }

  // زرار Next
  const next = document.createElement("button")
  next.className = "page-btn prev-next"
  next.textContent = "Next →"
  next.disabled = currentPage === totalPages
  next.onclick = function() {
    renderPage(currentPage + 1)
    renderPagination()
    updateProductCount()
  }
  pagination.appendChild(next)
}

// عدد المنتجات
// ============================
function updateProductCount() {
  const start = (currentPage - 1) * PRODUCTS_PER_PAGE + 1
  const end = Math.min(currentPage * PRODUCTS_PER_PAGE, filteredProducts.length)
  document.getElementById("productCount").textContent =
    `Showing ${start}-${end} of ${filteredProducts.length} Products`
}

// ال Sort
// ============================
document.getElementById("sortSelect").addEventListener("change", function() {
  const val = this.value

  if (val === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating)
  }
  if (val === "price-asc") {
    filteredProducts.sort((a, b) => a.price - b.price)
  }
  if (val === "price-desc") {
    filteredProducts.sort((a, b) => b.price - a.price)
  }
  if (val === "title") {
    filteredProducts.sort((a, b) => a.title.localeCompare(b.title))
  }

  renderPage(1)
  renderPagination()
  updateProductCount()
})

// ال Filter
// ============================
document.getElementById("applyFilter").addEventListener("click", function() {
  const min = parseInt(document.getElementById("priceMin").value)
  const max = parseInt(document.getElementById("priceMax").value)

  filteredProducts = allProducts.filter(function(p) {
    return p.price >= min && p.price <= max
  })

  renderPage(1)
  renderPagination()
  updateProductCount()
})

// Price Range Labels
document.getElementById("priceMin").addEventListener("input", function() {
  document.getElementById("priceMinLabel").textContent = `$${this.value}`
})

document.getElementById("priceMax").addEventListener("input", function() {
  document.getElementById("priceMaxLabel").textContent = `$${this.value}`
})

// Size Buttons
document.querySelectorAll(".size-btn").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.querySelectorAll(".size-btn").forEach(function(b) {
      b.classList.remove("active")
    })
    btn.classList.add("active")
  })
})

// Color Swatches
document.querySelectorAll(".swatch").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.querySelectorAll(".swatch").forEach(function(b) {
      b.classList.remove("active")
    })
    btn.classList.add("active")
  })
})

// ============================
document.addEventListener("DOMContentLoaded", function() {
  feather.replace()
  loadProducts()

  const closeBtn = document.getElementById("closeBtn")
  const banner = document.getElementById("topBanner")
  closeBtn.addEventListener("click", function() {
    banner.style.display = "none"
  })
})