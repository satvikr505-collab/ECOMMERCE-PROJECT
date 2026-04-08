// ================= PRODUCTS =================
const products = [
  {id:1, name:"Smartphone", price:500, image:"images/phone.jpg", category:"electronics", isLatest:true},
  {id:2, name:"Shoes", price:100, image:"images/shoes.jpg", category:"fashion", isLatest:true},
  {id:3, name:"Laptop", price:900, image:"images/laptop.jpg", category:"electronics", isLatest:false},
  {id:4, name:"Watch", price:200, image:"images/watch.jpg", category:"accessories", isLatest:false},
  {id:5, name:"Headphone", price:150, image:"images/headphone.jpg", category:"electronics", isLatest:false},
  {id:6, name:"Bag", price:80, image:"images/bag.jpg", category:"fashion", isLatest:false}
];


// ================= DISPLAY PRODUCTS =================
function displayProducts(list){
  let html = "";

  list.forEach(p => {
    html += `
    <div class="col-md-3 mb-4">
      <div class="card shadow-sm h-100">
        <img src="${p.image}" class="card-img-top" style="height:200px; object-fit:cover;">
        
        <div class="card-body text-center">
          <h5 class="fw-bold">${p.name}</h5>
          <p class="text-success fw-bold">$${p.price}</p>

          <a href="product-view.html?id=${p.id}" class="btn btn-primary btn-sm">View</a>
          <button onclick="addToCart(${p.id})" class="btn btn-success btn-sm">Add</button>
        </div>
      </div>
    </div>`;
  });

  $("#product-list").html(html);
}


// ================= CATEGORY HELPER =================
function getCategoryFromURL(){
  const params = new URLSearchParams(window.location.search);
  return params.get("category");
}


// ================= CART =================
function addToCart(id){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let item = cart.find(p => p.id == id);

  if(item){
    item.qty += 1;
  } else {
    let product = products.find(p => p.id == id);
    product.qty = 1;
    cart.push(product);
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart ✅");
}

function loadCart(){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let html = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;

    html += `
      <div>
        <h5>${item.name}</h5>
        <p>$${item.price} x ${item.qty}</p>
      </div>
    `;
  });

  $("#cart-items").html(html);
  $("#total").text("Total: $" + total);
}


// ================= PRODUCT VIEW =================
function getProduct(){
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  const product = products.find(p => p.id == id);

  if(product){
    $("#title").text(product.name);
    $("#image").attr("src", product.image);
    $("#price").text("$" + product.price);
  }
}


// ================= SEARCH =================
function searchProducts(keyword){
  return products.filter(p =>
    p.name.toLowerCase().includes(keyword.toLowerCase())
  );
}

function displaySearchResults(list){
  let html = "";

  list.forEach(p => {
    html += `
      <div class="col-md-3 mb-4">
        <div class="card">
          <img src="${p.image}" class="card-img-top" style="height:200px; object-fit:cover;">
          <div class="card-body text-center">
            <h5>${p.name}</h5>
            <p>$${p.price}</p>
          </div>
        </div>
      </div>
    `;
  });

  $("#search-results").html(html);
}


// ================= CHECKOUT =================
function loadSummary(){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let total = 0;
  let html = "";

  cart.forEach(item=>{
    total += item.price * item.qty;
    html += `<p>${item.name} x ${item.qty}</p>`;
  });

  html += `<h5>Total: $${total}</h5>`;

  $("#order-summary").html(html);
}


// ================= MAIN LOGIC =================
$(document).ready(function(){

  let path = window.location.pathname;

  // HOME PAGE (latest products)
  if(path.includes("index.html") || path === "/"){
    let latest = products.filter(p => p.isLatest);
    displayProducts(latest);
  }

  // PRODUCTS PAGE (category filter)
  if(path.includes("products.html")){
    let category = getCategoryFromURL();

    if(category){
      let filtered = products.filter(p => 
        p.category.toLowerCase() === category.toLowerCase()
      );
      displayProducts(filtered);
    } else {
      displayProducts(products);
    }
  }

  // PRODUCT VIEW
  if(path.includes("product-view.html")){
    getProduct();
  }

  // CART
  if($("#cart-items").length){
    loadCart();
  }

  // SEARCH
  if($("#searchInput").length){
    $("#searchInput").on("keyup", function(){
      let keyword = $(this).val();
      let results = searchProducts(keyword);
      displaySearchResults(results);
    });
  }

  // CHECKOUT
  if($("#checkoutForm").length){
    $("#checkoutForm").submit(function(e){
      e.preventDefault();
      alert("Order Placed Successfully!");
      window.location.href = "confirmation.html";
    });

    loadSummary();
  }

  // CONFIRMATION
  if($("#orderId").length){
    let orderId = Math.floor(Math.random()*100000);
    $("#orderId").text(orderId);
    $("#status").text("Success");
  }

  // CONTACT
  if($("#contactForm").length){
    $("#contactForm").submit(function(e){
      e.preventDefault();

      let name = $("#name").val();
      let email = $("#email").val();

      if(name === "" || email === ""){
        alert("All fields required");
      } else {
        alert("Form submitted successfully");
      }
    });
  }

  // SCROLL TOP
  $("#topBtn").click(function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });

});