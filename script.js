const toggle = document.querySelector("#billing-toggle");
const monthlyLabel = document.querySelector("#monthly-label");
const yearlyLabel = document.querySelector("#yearly-label");
const prices = document.querySelectorAll(".price");
const notes = document.querySelectorAll(".billing-note");

function setBilling(isYearly) {
  toggle.setAttribute("aria-checked", String(isYearly));
  monthlyLabel.classList.toggle("active", !isYearly);
  yearlyLabel.classList.toggle("active", isYearly);

  prices.forEach((price) => {
    price.textContent = isYearly ? price.dataset.yearly : price.dataset.monthly;
  });

  notes.forEach((note) => {
    note.textContent = isYearly ? note.dataset.yearNote : note.dataset.note;
  });
}

toggle.addEventListener("click", () => {
  const currentlyYearly = toggle.getAttribute("aria-checked") === "true";
  setBilling(!currentlyYearly);
});
