const form = document.getElementById("product-form");
const productName = document.getElementById("product-name");
const productImage = document.getElementById("product-image");
const productPrice = document.getElementById("product-price");
const productRating = document.getElementById("product-rating");
const productCategory = document.getElementById("product-category");
const productCount = document.getElementById("rating-count");
const productDescription = document.getElementById("product-description");

const productsContainer = document.getElementById("products");
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let editingProductId = null;  


/* ---------------- CART ICON + DROPDOWN ---------------- */
const cartIcon = document.createElement("div");
cartIcon.id = "cart-icon";
cartIcon.innerHTML = `
  <span style="font-size:28px;">🛒</span>
  <span id="cart-count" style="position:absolute;top:10px;right:10px;background:red;color:#fff;border-radius:50%;padding:2px 6px;font-size:12px;">
    ${cart.reduce((sum, item) => sum + item.qty, 0)}
  </span>
`;
document.body.appendChild(cartIcon);

const cartDropdown = document.createElement("div");
cartDropdown.id = "cart-dropdown";
Object.assign(cartDropdown.style, {
  position: "fixed",
  top: "80px",
  right: "30px",
  background: "#fff",
  border: "1px solid #ccc",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
  padding: "16px",
  minWidth: "250px",
  display: "none",
  zIndex: "1101"
});
cartDropdown.innerHTML = `
  <h4 style="margin-top:0">Cart Items</h4>
  <ul id="cart-dropdown-list" style="list-style:none;padding:0; max-height: 250px; overflow-y: auto;"></ul>
  <div id="cart-dropdown-total" style="margin-top:10px"></div>
`;

document.body.appendChild(cartDropdown);
renderCart();

// Toast notification container
const toast = document.createElement("div");
toast.id = "toast";
Object.assign(toast.style, {
  position: "fixed",
  top: "-50px", // start hidden above viewport
  left: "50%",
  width: "80%",
  transform: "translateX(-50%)",
  backgroundColor: "#28a745", // green
  color: "#fff",
  padding: "10px 20px",
  borderRadius: "6px",
  fontWeight: "bold",
  fontSize: "14px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
  zIndex: "1200",
  transition: "top 0.4s ease-in-out",
});
document.body.appendChild(toast);




cartIcon.onclick = () => {
  cartDropdown.style.display =
    cartDropdown.style.display === "none" ? "block" : "none";
};

document.addEventListener("click", (e) => {
  if (!cartIcon.contains(e.target) && !cartDropdown.contains(e.target)) {
    cartDropdown.style.display = "none";
  }
});

/* ---------------- RENDER CART ---------------- */
function renderCart() {
  const cartDropdownList = document.getElementById("cart-dropdown-list");
  const cartDropdownTotal = document.getElementById("cart-dropdown-total");

  cartDropdownList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    const li = document.createElement("li");
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";
    li.style.marginBottom = "8px";
    li.style.padding = "4px 0";
    li.style.borderBottom = "1px solid #eee";

    const titleSpan = document.createElement("span");
    titleSpan.textContent = `${item.title} x${item.qty} - $${(item.price * item.qty).toFixed(2)}`;
    titleSpan.style.flex = "1";
    titleSpan.style.marginRight = "8px";

    const controlsDiv = document.createElement("div");
    controlsDiv.style.display = "flex";
    controlsDiv.style.gap = "4px";

    // Decrease button
    const decreaseBtn = document.createElement("button");
    decreaseBtn.textContent = "−";
    Object.assign(decreaseBtn.style, {
      padding: "2px 6px",
      borderRadius: "4px",
      background: "#ff9100ff",
      cursor: "pointer",
      fontSize: "14px"
    });
    decreaseBtn.onmouseover = () => decreaseBtn.style.background = "#c57103ff";
    decreaseBtn.onmouseout = () => decreaseBtn.style.background = "#ff9100ff";
    decreaseBtn.onclick = (e) => {
      e.stopPropagation();
      item.qty -= 1;
      if (item.qty <= 0) cart.splice(index, 1);
      renderCart();
    };

    // Increase button
    const increaseBtn = document.createElement("button");
    increaseBtn.textContent = "+";
    Object.assign(increaseBtn.style, {
      padding: "2px 6px",
      borderRadius: "4px",
      background: "#0bbe05ff",
      cursor: "pointer",
      fontSize: "14px"
    });
    increaseBtn.onmouseover = () => increaseBtn.style.background = "#057201ff";
    increaseBtn.onmouseout = () => increaseBtn.style.background = "#0bbe05ff";
    increaseBtn.onclick = (e) => {
      e.stopPropagation();
      item.qty += 1;
      renderCart();
    };

    // Remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "🗑️";
    Object.assign(removeBtn.style, {
      padding: "2px 6px",
      borderRadius: "4px",
      background: "#e61010ff",
      color: "#fff",
      cursor: "pointer",
      fontSize: "14px"
    });
    removeBtn.onmouseover = () => removeBtn.style.background = "#ad0202ff";
    removeBtn.onmouseout = () => removeBtn.style.background = "#e61010ff";
    removeBtn.onclick = (e) => {
      e.stopPropagation();
      cart.splice(index, 1);
      renderCart();
    };

    controlsDiv.appendChild(decreaseBtn);
    controlsDiv.appendChild(increaseBtn);
    controlsDiv.appendChild(removeBtn);

    li.appendChild(titleSpan);
    li.appendChild(controlsDiv);
    cartDropdownList.appendChild(li);
  });

  cartDropdownTotal.textContent = `Total: $${total.toFixed(2)}`;
const count = cart.reduce((sum, item) => sum + item.qty, 0);
document.getElementById("cart-count").textContent = count;

  // Clear All button
  let clearBtn = document.getElementById("clear-cart-btn");
  if (!clearBtn) {
    clearBtn = document.createElement("button");
    clearBtn.id = "clear-cart-btn";
    clearBtn.textContent = "Clear All";
    Object.assign(clearBtn.style, {
      padding: "6px 12px",
      marginTop: "10px",
      width: "30%",
      border: "none",
      borderRadius: "6px",
      background: "#e61010ff",
      color: "#fff",
      cursor: "pointer",
      fontWeight: "bold",
      fontSize: "14px"
    });
    clearBtn.onmouseover = () => clearBtn.style.background = "#ad0202ff";
    clearBtn.onmouseout = () => clearBtn.style.background = "#e61010ff";
    clearBtn.onclick = () => {
      cart = [];
      renderCart();
    };
    cartDropdown.appendChild(clearBtn);
  }
  if (cart.length === 0 && clearBtn) {
    clearBtn.remove();
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}


/* ---------------- RENDER PRODUCT ---------------- */
function renderProduct(product, isCustom = false) {
  const div = document.createElement("div");
  div.className = "product";
  div.style.position = "relative";
  div.style.display = "flex";
  div.style.flexDirection = "column";
  div.style.alignItems = "center";
  div.style.padding = "12px";
  div.style.border = "1px solid #ddd";
  div.style.borderRadius = "8px";
  div.style.margin = "10px";
  div.style.width = "200px";

  let iconsHTML = "";
  if (isCustom) {
    iconsHTML = `
      <div class="icons" style="position:absolute;top:5px;right:5px;display:flex;gap:8px;">
        <span class="edit-product" style="cursor:pointer;font-size:18px;">✏️</span>
        <span class="delete-product" style="cursor:pointer;font-size:18px;">🗑️</span>
      </div>
    `;
  }

  div.innerHTML = `
    ${iconsHTML}
    <img src="${product.image}" alt="${product.title}" style="max-width:100%;border-radius:6px;cursor:pointer;">
    <h3 style="margin:8px 0;text-align:center;">${product.title}</h3>
    <p style="margin:4px 0;">Rating: ${product.rating?.rate || 0} (${product.rating?.count || 0} reviews)</p>
    <p style="margin:4px 0;font-weight:bold;">$${parseFloat(product.price).toFixed(2)}</p>
    <p style="margin:4px 0;font-size:13px;text-align:center;color:black;">${product.category || ""}</p>
    <div style="display:flex;flex-direction:column;gap:6px;width:100%;margin-top:auto;">
      <button class="view-details" style="padding:6px;border:none;background:#007bff;color:#fff;border-radius:4px;cursor:pointer;">View Details</button>
      <button class="add-to-cart" style="padding:6px;border:none;background:#28a745;color:#fff;border-radius:4px;cursor:pointer;">Add to Cart</button>
    </div>
  `;

  /* VIEW DETAILS */
  div.querySelector(".view-details").onclick = () => {
    window.location.href = `product.html?id=${product.id}`;
  };
  div.querySelector("img").onclick = () => {
    window.location.href = `product.html?id=${product.id}`;
  };

  /* ADD TO CART */
  div.querySelector(".add-to-cart").onclick = (e) => {
    e.stopPropagation();
    addToCart({ ...product, qty: 1 });
  };

  /* CUSTOM PRODUCT DELETE & EDIT */
  if (isCustom) {
    div.querySelector(".delete-product").onclick = (e) => {
      e.stopPropagation();
      let savedProducts = JSON.parse(localStorage.getItem("customProducts")) || [];
      savedProducts = savedProducts.filter((p) => p.id !== product.id);
      localStorage.setItem("customProducts", JSON.stringify(savedProducts));
      div.remove();
    };

    div.querySelector(".edit-product").onclick = (e) => {
      e.stopPropagation();
      editingProductId = product.id;
      productName.value = product.title;
      productImage.value = product.image;
      productPrice.value = product.price;
      productRating.value = product.rating?.rate || 0;
      productCount.value = product.rating?.count || 0;
      productDescription.value = product.description;
      productCategory.value = product.category || "";
      form.scrollIntoView({ behavior: "smooth" });
    };
  }

  productsContainer.appendChild(div);
}

function showToast(message) {
  toast.textContent = message;
  toast.style.top = "20px"; // slide down

  setTimeout(() => {
    toast.style.top = "-50px"; // slide back up
  }, 2000); // visible for 2 seconds
}

/* ---------------- ADD TO CART ---------------- */
function addToCart(product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
  showToast(`${product.title} added to cart!`);
}

/* ---------------- LOAD INITIAL PRODUCTS ---------------- */
function loadProducts(selectedCategory = "all") {
  productsContainer.innerHTML = "";

  if (selectedCategory === "all") {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((products) => {
        products.forEach((p) => renderProduct(p, false));
        const savedProducts = JSON.parse(localStorage.getItem("customProducts")) || [];
        savedProducts.forEach((p) => renderProduct(p, true));
      });
  } else {
    fetch(`https://fakestoreapi.com/products/category/${selectedCategory}`)
      .then((res) => res.json())
      .then((products) => {
        products.forEach((p) => renderProduct(p, false));
        const savedProducts = JSON.parse(localStorage.getItem("customProducts")) || [];
        savedProducts.filter(p => p.category === selectedCategory)
                     .forEach((p) => renderProduct(p, true));
      });
  }
}
loadProducts();

/* ---------------- FORM SUBMIT ---------------- */
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const newProduct = {
    id: editingProductId || Date.now(),
    title: productName.value,
    price: parseFloat(productPrice.value),
    image: productImage.value,
    category: productCategory.value,
    description: productDescription.value,
    rating: {
      rate: parseFloat(productRating.value) || 0,
      count: parseInt(productCount.value) || 0,
    },
  };

  let savedProducts = JSON.parse(localStorage.getItem("customProducts")) || [];

  if (editingProductId) {
    // Update existing custom product
    savedProducts = savedProducts.map((p) =>
      p.id === editingProductId ? newProduct : p
    );
    localStorage.setItem("customProducts", JSON.stringify(savedProducts));
    loadProducts();
    editingProductId = null;
  } else {
    // Add new custom product
    savedProducts.push(newProduct);
    localStorage.setItem("customProducts", JSON.stringify(savedProducts));
    renderProduct(newProduct, true);
  }

  form.reset();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------------- CATEGORY DROPDOWNS ---------------- */
const filterContainer = document.createElement("div");
filterContainer.id = "filter-container";
filterContainer.innerHTML = ``;
document.body.insertBefore(filterContainer, productsContainer);

const filterBtn = document.getElementById("filter-btn");
const filterSelect = document.getElementById("filter-select");

filterBtn.onclick = () => {
  filterSelect.style.display = filterSelect.style.display === "none" ? "inline-block" : "none";
};

// Populate categories for both form and filter
fetch("https://fakestoreapi.com/products/categories")
  .then(res => res.json())
  .then(categories => {
    categories.forEach(cat => {
      // Form category
      const option1 = document.createElement("option");
      option1.value = cat;
      option1.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
      productCategory.appendChild(option1);

      // Filter dropdown
      const option2 = document.createElement("option");
      option2.value = cat;
      option2.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
      filterSelect.appendChild(option2);
    });
  });

filterSelect.addEventListener("change", () => {
  loadProducts(filterSelect.value);
});
