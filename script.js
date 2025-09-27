const exprEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
let expression = "";

// Update display
function updateDisplay() {
  exprEl.textContent = expression || "0";
}

// Handle button clicks
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;
    const action = btn.getAttribute("data-action");

    if (action === "del") {
      expression = expression.slice(0, -1);
    } else if (action === "clear") {
      expression = "";
      resultEl.textContent = "";
    } else if (action === "equals") {
      calculate();
      return;
    } else {
      expression += value;
    }

    updateDisplay();
  });
});

// Calculate result
function calculate() {
  try {
    const evalResult = eval(expression);
    resultEl.textContent = evalResult;
    expression = evalResult.toString();
  } catch {
    resultEl.textContent = "Error";
  }
}
