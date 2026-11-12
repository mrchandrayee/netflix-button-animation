const button = document.querySelector("#netflixButton");
const hint = document.querySelector("#hint");
const toast = document.querySelector("#toast");
let toastTimer;

button.addEventListener("click", () => {
  const active = button.classList.toggle("is-active");
  hint.textContent = active ? "CLICK AGAIN TO RESET" : "HOVER TO ANIMATE";
});

button.addEventListener("pointerenter", () => {
  hint.textContent = "GLOWING ANIMATION";
});
button.addEventListener("pointerleave", () => {
  if (!button.classList.contains("is-active")) hint.textContent = "HOVER TO ANIMATE";
});

function notify(message) {
  toast.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.textContent = "", 1800);
}

document.querySelectorAll(".social-actions button").forEach(item => {
  item.addEventListener("click", async () => {
    item.classList.toggle("active");
    if (item.id === "shareButton" && navigator.share) {
      try {
        await navigator.share({title:"Netflix Button Animation",text:"A glowing red Netflix-style hover button made with HTML and CSS."});
      } catch (_) {}
      return;
    }
    notify(item.id === "likeButton" ? "Thanks for the love!" :
      item.id === "saveButton" ? "Animation saved." : "Share this button animation.");
  });
});
