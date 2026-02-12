const form = document.getElementById("form");
const emailInput = document.getElementById("email");
const errorMsg = document.getElementById("error-msg");

const signupCard = document.getElementById("signup-card");
const successCard = document.getElementById("success-card");
const userEmail = document.getElementById("user-email");
const dismissBtn = document.getElementById("dismiss-btn");

form.addEventListener("submit", function(e) {

  e.preventDefault();

  const emailValue = emailInput.value.trim();

  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!pattern.test(emailValue)) {

    errorMsg.textContent = "Valid email required";
    emailInput.classList.add("error");

  } else {

    errorMsg.textContent = "";
    emailInput.classList.remove("error");

    userEmail.textContent = emailValue;

    signupCard.style.display = "none";
    successCard.style.display = "block";
  }

});

dismissBtn.addEventListener("click", function() {

  successCard.style.display = "none";
  signupCard.style.display = "flex";
  emailInput.value = "";
});
