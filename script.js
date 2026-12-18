const menuButton = document.querySelector(".menu-btn");
const navigation = document.querySelector("nav");
if (menuButton) {
  menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", navigation.classList.contains("open"));
  });
}
const form = document.querySelector("#contact-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#form-status").textContent =
      "Thank you. This demonstration form does not send data to the channel.";
    form.reset();
  });
}
