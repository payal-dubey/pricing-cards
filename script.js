// Billing toggle: prices live in data-monthly / data-yearly attributes in the HTML.
const buttons = {
  monthly: document.getElementById("monthly"),
  yearly: document.getElementById("yearly"),
};
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

function setPeriod(period) {
  prices.forEach((p) => {
    p.textContent = Number(p.dataset[period]).toLocaleString("en-IN");
  });
  units.forEach((u) => {
    u.textContent = period === "monthly" ? "per month" : "per year";
  });
  Object.keys(buttons).forEach((key) => {
    buttons[key].setAttribute("aria-pressed", String(key === period));
    buttons[key].classList.toggle("active", key === period);
  });
}

buttons.monthly.addEventListener("click", () => setPeriod("monthly"));
buttons.yearly.addEventListener("click", () => setPeriod("yearly"));

setPeriod("monthly");
