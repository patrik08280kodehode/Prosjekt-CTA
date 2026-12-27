// Made string into id by using getElementById
const ctaButton = document.getElementById("cta-button");
const ctaItemMail = document.getElementById("cta-item-mail");
const ctaItemButton = document.getElementById("cta-item-button");

// Added event to string on click to be "show"
ctaButton.addEventListener("click", () => {
  ctaItemMail.classList.toggle("show");
  ctaItemButton.classList.toggle("show");
});

// This javascript file gives a button the ability to make email and sign up button appear on click
