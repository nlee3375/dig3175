// Color selection
const colorButtons = document.querySelectorAll(".color-swatch");
const selectedColor = document.getElementById("selected-color");
const colorPreview = document.getElementById("color-preview");

function updatePreview(button) {
  colorPreview.style.backgroundColor = getComputedStyle(button).backgroundColor;
  colorPreview.setAttribute("aria-label", `${button.dataset.color} color swatch`);
}

colorButtons.forEach(button => {
  button.addEventListener("click", () => {
    colorButtons.forEach(item => {
      item.classList.remove("selected");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("selected");
    button.setAttribute("aria-pressed", "true");

    selectedColor.textContent = button.dataset.color;
    updatePreview(button);
  });
});

// Quantity controls
let quantity = 1;

const quantityDisplay = document.getElementById("quantity");

document.getElementById("increase").addEventListener("click", () => {
  quantity++;
  quantityDisplay.textContent = quantity;
});

document.getElementById("decrease").addEventListener("click", () => {
  if (quantity > 1) {
    quantity--;
    quantityDisplay.textContent = quantity;
  }
});

// Add to Bag
document.getElementById("add-to-bag").addEventListener("click", () => {
  const size = document.getElementById("size").value;
  const message = document.getElementById("cart-message");

  if (!size) {
    message.textContent = "Please select a size before adding to your bag.";
    document.getElementById("size").focus();
    return;
  }

  message.textContent = `${quantity} item(s) added to your bag!`;
});