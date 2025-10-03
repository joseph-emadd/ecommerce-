// Select necessary elements
document.addEventListener("DOMContentLoaded", () => {
  // Get all "Add To Cart" buttons
  const addToCartButtons = document.querySelectorAll(".addtocart");
  const cartNumber = document.querySelector(".product-number");

  // Initialize cart count from storage or default to 0
  let cartCount = parseInt(localStorage.getItem("cartCount")) || 0;
  updateCartCount(cartCount);

  // Add event listeners to "Add To Cart" buttons
  addToCartButtons.forEach(button => {
      button.addEventListener("click", function (e) {
          // Ripple effect
          createRipple(e);

          // Increment cart count
          cartCount++;
          updateCartCount(cartCount);

          // Save cart count to local storage
          localStorage.setItem("cartCount", cartCount);

          // Show a confirmation message
          showConfirmation("Product added to cart!");
      });
  });

  // Function to update cart number on the header
  function updateCartCount(count) {
      cartNumber.textContent = count;
  }

  // Function to show confirmation message
  function showConfirmation(message) {
      const confirmation = document.createElement("div");
      confirmation.textContent = message;
      confirmation.classList.add("confirmation-popup");
      document.body.appendChild(confirmation);

      // Remove the popup after 2 seconds
      setTimeout(() => {
          confirmation.remove();
      }, 2000);
  }

  // Ripple effect function
  function createRipple(e) {
      const button = e.currentTarget;

      // Create ripple element
      const ripple = document.createElement("span");
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);

      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      ripple.className = "ripple";

      // Append ripple and remove it after animation
      button.appendChild(ripple);
      ripple.addEventListener("animationend", () => {
          ripple.remove();
      });
  }

  // Style confirmation popup and ripple (you can also add this in CSS if preferred)
  const style = document.createElement("style");
  style.textContent = `
      /* Confirmation Popup */
      .confirmation-popup {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background-color: #4caf50;
          color: white;
          padding: 10px 20px;
          border-radius: 5px;
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
          z-index: 1000;
          font-size: 14px;
      }

      /* Ripple Effect */
      .ripple {
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.6);
          transform: scale(0);
          animation: ripple-animation 0.6s linear;
          pointer-events: none;
      }

      @keyframes ripple-animation {
          to {
              transform: scale(4);
              opacity: 0;
          }
      }
  `;
  document.head.appendChild(style);
});


