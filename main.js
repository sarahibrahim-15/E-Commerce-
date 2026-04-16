document.addEventListener("DOMContentLoaded", function() {
  feather.replace()


  const closeBtn = document.getElementById("closeBtn")
  const banner = document.getElementById("topBanner")
  if (closeBtn && banner) {
    closeBtn.addEventListener("click", function() {
      banner.style.display = "none"
    })
  }


  if (document.getElementById("newArrivals")) {
    loadNewArrivals()
  }

  if (document.getElementById("topSelling")) {
    loadTopSelling()
  }

});

const prevBtn = document.getElementById("prevReview")
const nextBtn = document.getElementById("nextReview")
const track = document.getElementById("reviewsTrack")

if (prevBtn && nextBtn && track) {
  nextBtn.addEventListener("click", function() {
    track.scrollBy({ left: 320, behavior: "smooth" })
  })

  prevBtn.addEventListener("click", function() {
    track.scrollBy({ left: -320, behavior: "smooth" })
  })
}

async function loadNewArrivals() {

 
  const response = await fetch("https://dummyjson.com/products/category/mens-shirts?limit=4")

  const data = await response.json()

  const container = document.getElementById("newArrivals")

  data.products.forEach(function(product) {
    const oldPrice = product.price / (1 - product.discountPercentage / 100)
    container.innerHTML += `
    <div class="product-card">
      <div class="product-card-img">
        <img src="${product.thumbnail}" alt="${product.title}" />
      </div>
      <h3>${product.title}</h3>
      <div class="product-stars">
        ★★★★☆ <span>${product.rating}/5</span>
      </div>
     <div class="product-price">
      ${product.discountPercentage > 0 ? 
        `<span class="old-price">$${oldPrice.toFixed(2)}</span>` 
        : ""
      }
      <span class="new-price">$${product.price}</span>
       </div>
    </div>
  `
  })

}
//  Top Selling 
async function loadTopSelling() {

  const container = document.getElementById("topSelling")


  const categories = [
   "mens-shirts",    
  "tops",            
  "womens-dresses",  
  "sunglasses"    
  ]


  for (let i = 0; i < categories.length; i++) {
    const response = await fetch(`https://dummyjson.com/products/category/${categories[i]}?limit=1&skip=${i}`)
    const data = await response.json()
    const product = data.products[0]

    container.innerHTML += `
      <div class="product-card">
        <div class="product-card-img">
          <img src="${product.thumbnail}" alt="${product.title}" />
        </div>
        <h3>${product.title}</h3>
        <div class="product-stars">
          ★★★★☆ <span>${product.rating}/5</span>
        </div>
        <div class="product-price">
          <span>$${product.price}</span>
        </div>
      </div>
    `
  }

}
