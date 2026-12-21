// Interactive JavaScript Lab - Campus Canteen Ordering System

// MODULE 1: VARIABLES AND SCOPE
var canteenName = "Campus Canteen";
let cartItemsCount = 0;
const GST_RATE = 0.05;
const DISCOUNT_RATE = 0.10;

function exploreVariableScope() {
  console.clear();
  console.log("----- VARIABLES -----");
  var oldStyleVariable = "var can be reassigned";
  let changeableVariable = "let can be reassigned";
  const fixedVariable = "const cannot be reassigned";
  changeableVariable = "let value changed";
  console.log(oldStyleVariable, changeableVariable, fixedVariable);

  console.log("----- GLOBAL SCOPE -----");
  function displayCanteen() {
    console.log("Global variable:", canteenName);
  }
  displayCanteen();

  console.log("----- FUNCTION SCOPE -----");
  function calculateTemporaryBill() {
    let total = 500;
    console.log("Function-scoped total:", total);
  }
  calculateTemporaryBill();

  console.log("----- BLOCK SCOPE -----");
  if (true) {
    let discount = 50;
    const gst = 5;
    console.log("Block-scoped discount:", discount);
    console.log("Block-scoped GST:", gst);
  }

  console.log("----- LEXICAL SCOPE -----");
  function cartScope() {
    let total = 500;
    function displayTotal() {
      console.log("Inner function can access outer total:", total);
    }
    displayTotal();
  }
  cartScope();
  document.getElementById("functionResult").textContent = "Variable and scope examples executed. Check the Console tab.";
}

// MODULE 2: FUNCTIONS
function calculateTotal(price, quantity) {
  return price * quantity;
}

const calculateGST = function(amount) {
  return amount * GST_RATE;
};

const calculateDiscount = (amount) => amount * DISCOUNT_RATE;

function welcome() {
  console.log("Welcome to " + canteenName);
}

function showOrderMessage() {
  console.log("Order placed successfully");
}

// IIFE: initialize the application immediately
(function initializeCanteen() {
  console.log("Canteen Application Initialized");
})();

// MODULE 3: EVENTS
function logMouseEvent(message) {
  document.getElementById("mouseOutput").textContent = message;
  console.log(message);
}

document.addEventListener("DOMContentLoaded", function() {
  console.log("DOMContentLoaded: page is ready");
  document.querySelectorAll(".food-card").forEach(function(card) {
    card.addEventListener("mouseover", function() {
      card.style.backgroundColor = "#f0f7ef";
    });
    card.addEventListener("mouseout", function() {
      card.style.backgroundColor = "#ffffff";
    });
    card.addEventListener("dblclick", function() {
      const name = card.dataset.name;
      alert("Food item: " + name);
    });
    card.addEventListener("mousedown", function() {
      card.style.transform = "scale(0.98)";
    });
    card.addEventListener("mouseup", function() {
      card.style.transform = "";
    });
    card.addEventListener("mousemove", function(event) {
      card.title = "Pointer: " + event.offsetX + ", " + event.offsetY;
    });
  });
});

document.addEventListener("keydown", function(event) {
  const output = document.getElementById("keyOutput");
  if (output) output.textContent = "Last key pressed: " + event.key;
  console.log("keydown:", event.key);
});

document.addEventListener("keyup", function(event) {
  console.log("keyup:", event.key);
});

window.addEventListener("resize", function() {
  console.log("Window resized:", window.innerWidth, "x", window.innerHeight);
});

window.addEventListener("scroll", function() {
  // Demonstrates the scroll event without filling the console repeatedly.
});

// MODULE 4: EVENT HANDLING AND TRIGGERS
function inlineDemo() {
  document.getElementById("triggerOutput").textContent = "Inline onclick handler executed.";
  console.log("Inline event handling executed");
}

function listenerDemoHandler() {
  document.getElementById("triggerOutput").textContent = "addEventListener() handler executed.";
  console.log("addEventListener handler executed");
}

function removableHandler() {
  document.getElementById("triggerOutput").textContent = "This listener is active. Click Remove Event Listener to detach it.";
  console.log("Removable event listener executed");
}

let removableListenerActive = true;

function dispatchCartUpdate() {
  const cart = document.getElementById("cart");
  cart.dispatchEvent(new Event("itemAdded"));
}

document.getElementById("cart").addEventListener("itemAdded", function() {
  console.log("Custom cart update event received: Cart updated");
  document.getElementById("triggerOutput").textContent = "Custom itemAdded event received. Cart updated.";
});

document.addEventListener("orderPlaced", function(event) {
  console.log("Custom orderPlaced event received:", event.detail);
  document.getElementById("triggerOutput").textContent =
    "Custom order event: #" + event.detail.orderId + " – " + event.detail.status;
});

// MODULE 5: POPUP BOXES
function showAlertDemo() {
  alert("Hello! This is an alert popup from Campus Canteen.");
}

function showConfirmDemo() {
  const result = confirm("Do you want to continue with this demonstration?");
  document.getElementById("popupOutput").textContent =
    result ? "You selected OK: action confirmed." : "You selected Cancel: action cancelled.";
}

function showPromptDemo() {
  const name = prompt("Please enter your name:");
  document.getElementById("popupOutput").textContent =
    name && name.trim() ? "Welcome, " + name.trim() + "!" : "No name was entered.";
}

// MINI APPLICATION: FOOD MENU AND CART
const menu = [
  { id: "fried-rice", name: "Veg Fried Rice", price: 80 },
  { id: "biryani", name: "Chicken Biryani", price: 150 },
  { id: "dosa", name: "Masala Dosa", price: 60 },
  { id: "sandwich", name: "Sandwich", price: 50 },
  { id: "juice", name: "Fresh Juice", price: 40 }
];

const cart = {};

function addToCart(itemId, quantity = 1) {
  const item = menu.find(food => food.id === itemId);
  if (!item) return;
  if (!cart[itemId]) cart[itemId] = { ...item, quantity: 0 };
  cart[itemId].quantity += quantity;
  renderCart();
  dispatchCartUpdate();
  console.log(item.name + " added. Quantity:", cart[itemId].quantity);
}

function updateQuantity(itemId, change) {
  if (!cart[itemId]) return;
  cart[itemId].quantity += change;
  if (cart[itemId].quantity <= 0) delete cart[itemId];
  renderCart();
  dispatchCartUpdate();
}

function removeCartItem(itemId) {
  delete cart[itemId];
  renderCart();
  dispatchCartUpdate();
}

function calculateCartSubtotal() {
  return Object.values(cart).reduce((sum, item) => {
    return sum + calculateTotal(item.price, item.quantity);
  }, 0);
}

function formatRupees(amount) {
  return "₹" + amount.toFixed(2);
}

function renderCart() {
  const cartContainer = document.getElementById("cartItems");
  const items = Object.values(cart);
  cartItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = cartItemsCount;

  if (items.length === 0) {
    cartContainer.innerHTML = '<p class="empty-cart">Your cart is empty. Add something delicious!</p>';
  } else {
    cartContainer.innerHTML = items.map(item => `
      <div class="cart-row">
        <div>
          <h4>${item.name}</h4>
          <small>${formatRupees(item.price)} each · Subtotal ${formatRupees(item.price * item.quantity)}</small>
        </div>
        <div class="quantity-controls" aria-label="Quantity controls">
          <button type="button" data-action="decrease" data-id="${item.id}" aria-label="Decrease ${item.name}">−</button>
          <strong>${item.quantity}</strong>
          <button type="button" data-action="increase" data-id="${item.id}" aria-label="Increase ${item.name}">+</button>
        </div>
        <strong>${formatRupees(item.price * item.quantity)}</strong>
        <button class="remove-btn" type="button" data-action="remove" data-id="${item.id}">Remove</button>
      </div>
    `).join("");
  }

  const subtotal = calculateCartSubtotal();
  const gst = calculateGST(subtotal);
  const discount = calculateDiscount(subtotal);
  const finalTotal = subtotal + gst - discount;
  document.getElementById("subtotal").textContent = formatRupees(subtotal);
  document.getElementById("gstAmount").textContent = formatRupees(gst);
  document.getElementById("discountAmount").textContent = "−" + formatRupees(discount);
  document.getElementById("finalTotal").textContent = formatRupees(finalTotal);
}

function filterFoodMenu() {
  const searchTerm = document.getElementById("foodSearch").value.toLowerCase().trim();
  const category = document.getElementById("foodCategory").value;
  document.querySelectorAll(".food-card").forEach(card => {
    const matchesName = card.dataset.name.toLowerCase().includes(searchTerm);
    const matchesCategory = category === "all" || card.dataset.category === category;
    card.classList.toggle("hidden", !(matchesName && matchesCategory));
  });
}

function placeOrder() {
  const items = Object.values(cart);
  if (items.length === 0) {
    alert("Your cart is empty. Please add food items first.");
    return;
  }

  const confirmed = confirm("Do you want to place this order?");
  if (!confirmed) {
    document.getElementById("orderOutput").textContent = "Order cancelled. Your cart has been kept.";
    console.log("Order cancelled");
    return;
  }

  const customerName = prompt("Please enter your name:");
  if (customerName === null || customerName.trim() === "") {
    alert("A customer name is required. Your order was not placed.");
    return;
  }

  const orderId = Math.floor(1000 + Math.random() * 9000);
  const total = calculateCartSubtotal() + calculateGST(calculateCartSubtotal()) - calculateDiscount(calculateCartSubtotal());
  const orderEvent = new CustomEvent("orderPlaced", {
    detail: { orderId: orderId, status: "Success", customer: customerName.trim() }
  });
  document.dispatchEvent(orderEvent);

  document.getElementById("orderOutput").textContent =
    "Thank you, " + customerName.trim() + "! Order #" + orderId + " placed. Final bill: " + formatRupees(total);
  alert("Order placed successfully! Thank you, " + customerName.trim() + ".");
  showOrderMessage();

  Object.keys(cart).forEach(id => delete cart[id]);
  renderCart();
}

// PAGE INITIALIZATION AND EVENT LISTENERS
document.getElementById("scopeBtn").addEventListener("click", exploreVariableScope);

document.getElementById("declarationBtn").addEventListener("click", function() {
  const result = calculateTotal(100, 2);
  document.getElementById("functionResult").textContent = "Function declaration: ₹100 × 2 = ₹" + result;
  console.log("Function declaration result:", result);
});

document.getElementById("expressionBtn").addEventListener("click", function() {
  const result = calculateGST(500);
  document.getElementById("functionResult").textContent = "Function expression: 5% GST on ₹500 = ₹" + result;
  console.log("Function expression result:", result);
});

document.getElementById("arrowBtn").addEventListener("click", function() {
  const result = calculateDiscount(500);
  document.getElementById("functionResult").textContent = "Arrow function: 10% discount on ₹500 = ₹" + result;
  console.log("Arrow function result:", result);
});

document.getElementById("anonymousBtn").addEventListener("click", function() {
  document.getElementById("functionResult").textContent = "Anonymous function callback executed. Check Console.";
  console.log("Anonymous function executed");
});

document.getElementById("iifeBtn").addEventListener("click", function() {
  (function() {
    document.getElementById("functionResult").textContent = "IIFE executed immediately when invoked.";
    console.log("IIFE demonstration executed");
  })();
});

document.getElementById("mouseTestBtn").addEventListener("click", function() {
  logMouseEvent("Mouse click event detected. Hover over a food card to test mouseover and mouseout; double-click a card for details.");
});

document.getElementById("demoName").addEventListener("input", function() {
  document.getElementById("formOutput").textContent = "Input event: " + this.value;
});
document.getElementById("demoName").addEventListener("focus", function() {
  document.getElementById("formOutput").textContent = "Focus event: field selected.";
});
document.getElementById("demoName").addEventListener("blur", function() {
  document.getElementById("formOutput").textContent = this.value.trim() ? "Blur event: field left." : "Blur event: please enter a sample name.";
});
document.getElementById("demoCategory").addEventListener("change", function() {
  document.getElementById("eventResult").textContent = "Change event: selected " + (this.value || "no category");
});
document.getElementById("demoForm").addEventListener("submit", function(event) {
  event.preventDefault();
  document.getElementById("eventResult").textContent = "Submit event detected. Category: " + (document.getElementById("demoCategory").value || "not selected");
});

document.getElementById("domPropertyBtn").onclick = function() {
  document.getElementById("triggerOutput").textContent = "DOM onclick property handler executed.";
  console.log("DOM event property executed");
};

document.getElementById("listenerBtn").addEventListener("click", listenerDemoHandler);
document.getElementById("removeListenerBtn").addEventListener("click", function() {
  if (removableListenerActive) {
    document.getElementById("listenerBtn").addEventListener("click", removableHandler);
    document.getElementById("listenerBtn").removeEventListener("click", removableHandler);
    removableListenerActive = false;
    document.getElementById("triggerOutput").textContent = "A registered removable handler has been detached. See Console.";
    console.log("removeEventListener() executed");
  } else {
    document.getElementById("listenerBtn").addEventListener("click", removableHandler);
    removableListenerActive = true;
    document.getElementById("triggerOutput").textContent = "Removable listener registered again. Click Listener Demo.";
  }
});

document.getElementById("triggerEventBtn").addEventListener("click", function() {
  const event = new Event("itemAdded");
  document.getElementById("cart").dispatchEvent(event);
});

document.getElementById("autoAddBtn").addEventListener("click", function() {
  document.querySelector('.add-btn[data-id="fried-rice"]').click();
  document.getElementById("triggerOutput").textContent = "click() triggered the Veg Fried Rice Add to Cart button.";
});

document.getElementById("customEventBtn").addEventListener("click", function() {
  const orderEvent = new CustomEvent("orderPlaced", {
    detail: { orderId: 101, status: "Success" }
  });
  document.dispatchEvent(orderEvent);
});

document.getElementById("alertDemoBtn").addEventListener("click", showAlertDemo);
document.getElementById("confirmDemoBtn").addEventListener("click", showConfirmDemo);
document.getElementById("promptDemoBtn").addEventListener("click", showPromptDemo);

document.getElementById("foodGrid").addEventListener("click", function(event) {
  const button = event.target.closest(".add-btn");
  if (button) addToCart(button.dataset.id);
});

document.getElementById("cartItems").addEventListener("click", function(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = button.dataset.id;
  if (button.dataset.action === "increase") updateQuantity(id, 1);
  if (button.dataset.action === "decrease") updateQuantity(id, -1);
  if (button.dataset.action === "remove") removeCartItem(id);
});

document.getElementById("foodSearch").addEventListener("input", filterFoodMenu);
document.getElementById("foodCategory").addEventListener("change", filterFoodMenu);
document.getElementById("clearCartBtn").addEventListener("click", function() {
  Object.keys(cart).forEach(id => delete cart[id]);
  renderCart();
  document.getElementById("orderOutput").textContent = "Cart cleared.";
});
document.getElementById("placeOrderBtn").addEventListener("click", placeOrder);

document.getElementById("menuToggle").addEventListener("click", function() {
  document.getElementById("navLinks").classList.toggle("open");
});
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", function() {
    document.getElementById("navLinks").classList.remove("open");
  });
});

renderCart();
