const sheet = document.querySelector("[data-mode]");
const controls = sheet.querySelector(".tabs");
const buttons = controls.querySelectorAll("button");
const label = sheet.querySelector("figcaption");
const rows = sheet.querySelectorAll("[data-after]");
function show(mode) {
  sheet.dataset.mode = mode;
  buttons.forEach((button) =>
    button.setAttribute("aria-pressed", String(button.value === mode)),
  );
  rows.forEach((cell) => {
    cell.textContent = cell.dataset[mode];
  });
  label.textContent =
    mode === "after"
      ? "18 minutes moved from Friday to Wednesday. The total stayed at 7.50 hours."
      : "The original sheet had 1.20 hours on Wednesday and 1.30 on Friday. Compare the correction.";
}
buttons.forEach((button) =>
  button.addEventListener("click", () => show(button.value)),
);
controls.hidden = false;
const hour = sheet.querySelector(".hour");
const entries = sheet.querySelector("#entries");
hour.addEventListener("click", () => {
  entries.hidden = !entries.hidden;
  hour.setAttribute("aria-expanded", String(!entries.hidden));
});
