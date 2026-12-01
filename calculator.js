"use strict";

const form = document.querySelector("#calculator-form");
const tcvInput = document.querySelector("#tcv");
const termInput = document.querySelector("#term");
const error = document.querySelector("#input-error");
const note = document.querySelector("#result-note");
const outputs = ["acv", "rr", "monthly-spend", "inv"].map((id) => document.getElementById(id));
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function updateResults() {
  const tcv = tcvInput.valueAsNumber;
  const term = Number(termInput.value);
  const validTcv = tcvInput.validity.valid && Number.isFinite(tcv);
  const validTerm = Number.isInteger(term) && term >= 1 && term <= 5;

  tcvInput.setAttribute("aria-invalid", String(!validTcv));
  termInput.setAttribute("aria-invalid", String(!validTerm));

  if (!validTcv || !validTerm) {
    error.textContent = !validTcv
      ? "Enter a value from $0 to $1 trillion, with no more than two decimal places."
      : "Choose a contract term from 1 to 5 years.";
    outputs.forEach((output) => { output.value = "\u2014"; });
    note.textContent = "Enter valid contract details to see your results.";
    return;
  }

  const acv = tcv / term;
  const rr = acv * 0.25;
  const values = [acv, rr, rr / 12, rr * 0.20];
  outputs.forEach((output, index) => { output.value = usd.format(values[index]); });
  error.textContent = "";
  note.textContent = "Monthly spend is RR / 12. Other results are annual amounts. All amounts are rounded to the nearest cent.";
}

form.addEventListener("input", updateResults);
form.addEventListener("change", updateResults);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  updateResults();
});
updateResults();
