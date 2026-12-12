// ==========================================================
// Expense Tracker - script.js
// ==========================================================

// ---------- 1. Grab HTML elements (so JavaScript can control them) ----------
const form = document.getElementById("expense-form");
const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const categoryInput = document.getElementById("expense-category");
const expenseList = document.getElementById("expense-list");
const totalAmountText = document.getElementById("total-amount");
const expenseCountText = document.getElementById("expense-count");
const emptyMessage = document.getElementById("empty-message");

// NEW: each category has its own cute icon
const categoryIcons = {
  Food: "🍜",
  Travel: "🚌",
  Shopping: "🛍️",
  Study: "📚",
  Other: "✨"
};

// ---------- 2. Main data: an array (list) of expense objects ----------
// Each expense looks like: { id: 171234, name: "Lunch", amount: 120, category: "Food" }
// We try to load saved expenses from the browser; if none, start with an empty array.
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// ---------- 3. Function: save expenses in the browser's memory ----------
function saveExpenses() {
  // localStorage only stores text, so we convert the array to text with JSON.stringify
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

// ---------- 4. Function: show everything on the screen ----------
function renderExpenses() {
  // Clear the old list first, otherwise items would be repeated
  expenseList.innerHTML = "";

  // Loop through every expense and build one <li> for it
  expenses.forEach(function (expense) {
    const item = document.createElement("li");
    item.className = "expense-item " + expense.category; // used by CSS for the colour stripe

    // NEW: icon bubble based on the category
    const iconEl = document.createElement("div");
    iconEl.className = "expense-icon";
    iconEl.textContent = categoryIcons[expense.category] || "✨";

    // Left side: name + category
    const info = document.createElement("div");
    info.className = "expense-info";

    const nameEl = document.createElement("div");
    nameEl.className = "expense-name";
    nameEl.textContent = expense.name; // textContent is safe (no HTML injection)

    const categoryEl = document.createElement("div");
    categoryEl.className = "expense-category";
    categoryEl.textContent = expense.category;

    info.append(nameEl, categoryEl);

    // Middle: amount
    const amountEl = document.createElement("div");
    amountEl.className = "expense-amount";
    amountEl.textContent = formatMoney(expense.amount);

    // Right side: delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      // NEW: play the slide-out animation first, then delete after 300ms
      item.classList.add("removing");
      setTimeout(function () {
        deleteExpense(expense.id); // delete THIS expense using its id
      }, 300);
    });

    item.append(iconEl, info, amountEl, deleteBtn);
    expenseList.appendChild(item);
  });

  updateSummary();
}

// ---------- 5. Function: update total and count ----------
function updateSummary() {
  let total = 0;

  // Add every expense amount to total
  expenses.forEach(function (expense) {
    total += expense.amount;
  });

  totalAmountText.textContent = formatMoney(total);
  expenseCountText.textContent = expenses.length; // .length = how many items in the array

  // NEW: make the numbers "bump" whenever they change
  bumpElement(totalAmountText);
  bumpElement(expenseCountText);

  // Show the "nothing here yet" message only when the list is empty
  emptyMessage.style.display = expenses.length === 0 ? "block" : "none";
}

// ---------- 6. Function: format a number as rupees (1500 -> ₹1,500) ----------
function formatMoney(number) {
  return "₹" + number.toLocaleString("en-IN");
}

// ---------- NEW: Function: replay the small bump animation ----------
function bumpElement(element) {
  element.classList.remove("bump");
  void element.offsetWidth; // trick: forces the browser to restart the animation
  element.classList.add("bump");
}

// ---------- 7. Function: add a new expense ----------
function addExpense(event) {
  // Stop the form from reloading the page (its default behaviour)
  event.preventDefault();

  // Get what the user typed
  const name = nameInput.value.trim();          // trim() removes extra spaces
  const amount = parseFloat(amountInput.value); // convert text "150" -> number 150
  const category = categoryInput.value;

  // Simple validation: stop if something is wrong
  if (name === "" || isNaN(amount) || amount <= 0) {
    alert("Please enter a valid name and an amount greater than 0.");
    return;
  }

  // Create the expense object
  const newExpense = {
    id: Date.now(), // current time in milliseconds = a unique id
    name: name,
    amount: amount,
    category: category
  };

  expenses.push(newExpense); // add to the end of the array
  saveExpenses();
  renderExpenses();

  // Clear the form and put the cursor back in the first box
  form.reset();
  nameInput.focus();
}

// ---------- 8. Function: delete one expense ----------
function deleteExpense(id) {
  // filter() keeps only the expenses whose id is NOT the one we want to delete
  expenses = expenses.filter(function (expense) {
    return expense.id !== id;
  });

  saveExpenses();
  renderExpenses();
}

// ---------- 9. Events: connect user actions to functions ----------
form.addEventListener("submit", addExpense); // runs when "Add expense" is clicked or Enter is pressed

// ---------- 10. Start: draw saved expenses when the page opens ----------
renderExpenses();