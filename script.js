document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn");
  const closeButtons = document.querySelectorAll(".close-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const popupId = button.getAttribute("data-popup");
      document.getElementById(popupId).style.display = "flex";

      document.getElementById("popup").classList.remove("hidden");
      document.querySelector(".item").classList.add("blurred");
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      button.closest(".popup").style.display = "none";

      document.getElementById("popup").classList.add("hidden");
      document.querySelector(".item").classList.remove("blurred");
    });
  });

  window.addEventListener("click", (event) => {
    if (event.target.classList.contains("popup")) {
      event.target.style.display = "none";

      document.getElementById("popup").classList.add("hidden");
      document.querySelector(".item").classList.remove("blurred");
    }
  });
});
