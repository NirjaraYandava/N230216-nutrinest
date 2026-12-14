// Streamly website interactions
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close the mobile menu after a navigation link is selected.
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

// Switch between illustrative monthly and annual package prices.
const billingButtons = document.querySelectorAll(".billing-button");
const priceAmounts = document.querySelectorAll(".price strong");
const pricePeriods = document.querySelectorAll(".price-period");

billingButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const period = button.dataset.period;
    billingButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    priceAmounts.forEach((price) => {
      price.textContent = "₹" + price.dataset[period];
    });
    pricePeriods.forEach((label) => {
      label.textContent = period === "monthly" ? "/ month" : "/ year";
    });
  });
});

// Demonstration contact form: validates fields and displays a local confirmation.
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const customerName = document.getElementById("name").value.trim();
  formStatus.textContent = `Thanks, ${customerName}! Your demo enquiry has been recorded on this page. No email was sent.`;
  contactForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
