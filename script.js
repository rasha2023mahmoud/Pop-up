const popup = document.getElementById("popup");
const closeBtn = document.getElementById("close-popup");
const discountBtn = document.getElementById("discount-btn");
const emailInput = document.getElementById("email-input");
const submitBtn = document.getElementById("btn");
const resultText = document.getElementById("result-text");

// Cookies
function hasCookie() {
  return document.cookie.includes("popupSeen=true");
}

// show pop up
function showPopUp() {
  popup.classList.remove("hidden");
}

// hide pop up
function hidePopUp() {
  popup.classList.add("hidden");
  document.cookie = "popupSeen=true; max-age=604800; path=/";
}

window.onload = () => {
  if (!hasCookie()) showPopUp();
};

closeBtn.addEventListener("click", hidePopUp);
discountBtn.addEventListener("click", showPopUp);

submitBtn.addEventListener("click", () => {
  const emailValue = emailInput.value.trim();
  if (emailValue === "") {
    resultText.textContent = "Please enter your email";
    return;
  }

  if (!emailValue) {
    resultText.textContent = "Please enter your email";
    return;
  }

  if (!isValidEmail(emailValue)) {
    resultText.textContent = "Please enter your valid email";
    return;
  }
  resultText.textContent = "Your Email is succecfully";

  localStorage.getItem("savedEmail", emailValue);

  let emails = JSON.parse(localStorage.getItem("savedEmails") || "[]");
  if (!emails.includes(emailValue)) {
    emails.push(emailValue);
    localStorage.setItem("savedEmails", JSON.stringify(emails));
    resultText.textContent = "Your email has been registered ✅";
  } else {
    resultText.textContent = "Your email was regristed";
  }
  emailInput.value = "";
});

function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}


