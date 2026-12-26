const form = document.getElementById("form");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const list = document.getElementById("list");

// Kunin ang naka-save na transactions
let transactions = [];
try {
  transactions = JSON.parse(localStorage.getItem("transactions")) || [];
} catch (e) {}

function money(value) {
  const sign = value < 0 ? "-" : "";
  return sign + "$" + Math.abs(value).toFixed(2);
}

function save() {
  try {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  } catch (e) {}
}

function render() {
  list.innerHTML = "";
  let income = 0;
  let expense = 0;

  transactions.forEach((t, index) => {
    if (t.amount > 0) income += t.amount;
    else expense += t.amount;

    const item = document.createElement("li");
    item.className = t.amount > 0 ? "plus" : "minus";

    const name = document.createElement("span");
    name.textContent = t.description;

    const value = document.createElement("strong");
    value.textContent = money(t.amount);

    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.addEventListener("click", () => {
      transactions.splice(index, 1);
      save();
      render();
    });

    item.append(name, value, remove);
    list.append(item);
  });

  // I-round para maiwasan ang -$0.00
  const balance = Math.round((income + expense) * 100) / 100;
  document.getElementById("balance").textContent = money(balance);
  document.getElementById("income").textContent = money(income);
  document.getElementById("expense").textContent = money(Math.abs(expense));
  document.getElementById("empty").hidden = transactions.length > 0;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = description.value.trim();
  const number = Math.round(Number(amount.value) * 100) / 100;
  if (!text || !number) return;   // bawal ang blangko o zero

  transactions.push({ description: text, amount: number });
  save();
  render();
  form.reset();
  description.focus();
});

render();