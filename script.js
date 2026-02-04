const card = document.querySelector(".card");
const envelopeBtn = document.getElementById("envelopeBtn");

function setOpen(isOpen) {
  card.classList.toggle("open", isOpen);
  envelopeBtn.setAttribute("aria-expanded", String(isOpen));
}

setOpen(false); // start closed

envelopeBtn.addEventListener("click", () => {
  setOpen(!card.classList.contains("open"));
});
